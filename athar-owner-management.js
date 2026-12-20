/* Secure Athar owner/reviewer workspace. All access is enforced by Supabase RLS/RPC. */
(() => {
  'use strict';
  const $ = (selector, root=document) => root.querySelector(selector);
  let role = null;
  let busy = false;
  let editingItemId = null;
  const esc = value => String(value ?? '');
  const make = (tag, cls, value) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (value !== undefined) node.textContent = value;
    return node;
  };
  function ensureWorkspace() {
    const session = $('#athar-owner-session');
    if (!session || $('#athar-management')) return;
    const root = make('section');
    root.id = 'athar-management';
    root.className = 'athar-management';
    root.innerHTML = `
      <div class="athar-management-head">
        <h3>مساحة العمل التحريرية</h3>
        <p class="muted" id="athar-management-status" role="status" aria-live="polite">جاري تحميل المحتوى...</p>
      </div>
      <div id="athar-owner-create-wrap">
        <h4>إضافة محتوى جديد</h4>
        <form id="athar-owner-create" class="athar-editor-form">
          <label for="athar-new-title">العنوان</label>
          <input id="athar-new-title" maxlength="180" minlength="3" required>
          <label for="athar-new-body">المحتوى</label>
          <textarea id="athar-new-body" minlength="10" maxlength="20000" rows="5" required></textarea>
          <label for="athar-new-category">المجال</label>
          <input id="athar-new-category" maxlength="80" required placeholder="مثال: الأخلاق">
          <label for="athar-new-type">نوع المحتوى</label>
          <select id="athar-new-type">
            <option value="benefit">فائدة</option>
            <option value="lesson">درس مبسّط</option>
            <option value="action">عمل قابل للتطبيق</option>
            <option value="family_card">بطاقة عائلية</option>
            <option value="resource">مورد نافع</option>
          </select>
          <label for="athar-new-source">اسم المصدر</label>
          <input id="athar-new-source" maxlength="300">
          <label for="athar-new-url">رابط المصدر (اختياري)</label>
          <input id="athar-new-url" type="url" maxlength="2000" placeholder="https://...">
          <label for="athar-new-reference">المرجع / بيانات التوثيق</label>
          <textarea id="athar-new-reference" maxlength="3000" rows="3"></textarea>
          <div class="athar-management-actions"><button type="submit" id="athar-owner-save">حفظ كمسودة</button><button type="button" id="athar-owner-cancel-edit" hidden>إلغاء التعديل</button></div>
        </form>
      </div>
      <div id="athar-review-note-wrap" hidden>
        <h4>قائمة المراجعة</h4>
        <p class="muted">راجع النص والمصدر والمرجع قبل اتخاذ القرار. الموافقة تنشر المحتوى.</p>
      </div>
      <div class="athar-management-list" id="athar-management-list"></div>
    `;
    session.append(root);
  }
  const setStatus = message => {
    const node = $('#athar-management-status');
    if (node) node.textContent = message;
  };
  function field(label, value) {
    const p = make('p', 'athar-management-meta');
    const strong = make('strong', '', label + ': ');
    p.append(strong, document.createTextNode(esc(value) || 'غير مذكور'));
    return p;
  }
  async function load() {
    if (busy || !role || !window.ZadAtharOwnerApi) return;
    busy = true;
    setStatus('جاري تحميل العناصر حسب صلاحيتك...');
    const list = $('#athar-management-list');
    const createWrap = $('#athar-owner-create-wrap');
    const reviewWrap = $('#athar-review-note-wrap');
    if (!list) { busy = false; return; }
    list.replaceChildren();
    try {
      const client = await window.ZadAtharOwnerApi.getClient();
      let query = client.from('athar_items').select('id,title,body,category,content_type,source_name,source_url,reference_text,status,created_at,updated_at');
      query = role === 'owner'
        ? query.eq('author_id', (await client.auth.getUser()).data.user.id).order('updated_at', {ascending:false})
        : query.eq('status', 'submitted').order('created_at', {ascending:true});
      const { data, error } = await query;
      if (error) throw error;
      createWrap.hidden = role !== 'owner';
      reviewWrap.hidden = role !== 'reviewer';
      if (!data?.length) {
        list.append(make('p', 'athar-management-empty', role === 'owner' ? 'ما ثماش محتوى بعد. تنجم تبدأ بمسودة جديدة.' : 'قائمة المراجعة فارغة حالياً.'));
      }
      (data || []).forEach(item => {
        const card = make('article', 'athar-management-item');
        const heading = make('h4', '', item.title);
        const status = make('span', 'athar-management-badge', ({
          draft:'مسودة', submitted:'في انتظار المراجعة', changes_requested:'مطلوب تعديل',
          published:'منشور', rejected:'مرفوض', archived:'مؤرشف'
        })[item.status] || item.status);
        card.append(heading, status, field('المجال', item.category), field('النص', item.body),
          field('نوع المحتوى', item.content_type), field('المصدر', item.source_name),
          field('الرابط', item.source_url), field('المرجع', item.reference_text));
        if (role === 'owner' && ['draft','changes_requested'].includes(item.status)) {
          const edit = make('button', 'athar-management-action', 'تعديل المحتوى');
          edit.type = 'button';
          edit.addEventListener('click', () => {
            editingItemId = item.id;
            $('#athar-new-title').value = item.title || '';
            $('#athar-new-body').value = item.body || '';
            $('#athar-new-category').value = item.category || '';
            $('#athar-new-type').value = item.content_type || 'benefit';
            $('#athar-new-source').value = item.source_name || '';
            $('#athar-new-url').value = item.source_url || '';
            $('#athar-new-reference').value = item.reference_text || '';
            $('#athar-owner-save').textContent = 'حفظ التعديلات كمسودة';
            $('#athar-owner-cancel-edit').hidden = false;
            $('#athar-new-title').focus();
            setStatus('تعدّل في المحتوى، وبعد الحفظ تنجم ترسلو للمراجعة من جديد.');
          });
          card.append(edit);
          const submit = make('button', 'athar-management-action', 'إرسال للمراجعة');
          submit.type = 'button';
          submit.addEventListener('click', async () => {
            submit.disabled = true;
            try {
              const { error: updateError } = await client.from('athar_items')
                .update({status:'submitted',updated_at:new Date().toISOString()})
                .eq('id', item.id);
              if (updateError) throw updateError;
              setStatus('تم إرسال المحتوى للمراجعة.');
              await load();
            } catch (error) { setStatus('تعذّر الإرسال: ' + (error.message || 'خطأ غير معروف')); submit.disabled = false; }
          });
          card.append(submit);
        }
        if (role === 'reviewer' && item.status === 'submitted') {
          const noteLabel = make('label', '', 'ملاحظة المراجع');
          const note = make('textarea', 'athar-review-note');
          note.rows = 2; note.maxLength = 3000; note.placeholder = 'سبب القرار أو التعديلات المطلوبة (اختياري)';
          const actions = make('div', 'athar-management-actions');
          [['approve','موافقة ونشر'],['request_changes','طلب تعديل'],['reject','رفض']].forEach(([decision,label]) => {
            const button = make('button', 'athar-management-action', label);
            button.type = 'button';
            button.addEventListener('click', async () => {
              if (decision === 'approve' && (!item.source_name?.trim() || !item.reference_text?.trim())) {
                setStatus('لا يمكن الموافقة قبل استكمال اسم المصدر والمرجع.');
                return;
              }
              button.disabled = true;
              try {
                const { data: result, error: reviewError } = await client.rpc('athar_review_item', {
                  p_item_id:item.id, p_decision:decision, p_note:note.value.trim() || null
                });
                if (reviewError) throw reviewError;
                setStatus('تم تسجيل قرار المراجعة: ' + result);
                await load();
              } catch (error) { setStatus('تعذّر تسجيل القرار: ' + (error.message || 'خطأ غير معروف')); button.disabled = false; }
            });
            actions.append(button);
          });
          card.append(noteLabel, note, actions);
        }
        list.append(card);
      });
      setStatus('تم تحميل ' + (data?.length || 0) + ' عنصر.');
    } catch (error) {
      setStatus('تعذّر تحميل المحتوى: ' + (error.message || 'تحقق من الاتصال والصلاحيات.'));
    } finally { busy = false; }
  }
  function activate(detail) {
    role = detail?.role || window.ZadAtharOwnerApi?.getRole?.() || null;
    if (!role) return;
    ensureWorkspace();
    load();
  }
  window.addEventListener('zad:athar-owner-ready', event => activate(event.detail));
  window.addEventListener('zad:athar-owner-logout', () => {
    role = null;
    const root = $('#athar-management');
    if (root) root.remove();
  });
  if (window.ZadAtharOwnerApi?.getRole?.()) activate({role:window.ZadAtharOwnerApi.getRole()});
  const style = document.createElement('style');
  style.textContent = `
    .athar-management{margin-top:18px;padding-top:16px;border-top:1px solid #e4e9e2}
    .athar-management h3,.athar-management h4{color:#315f91;margin:10px 0}
    .athar-editor-form{display:grid;gap:7px;margin:12px 0 18px}
    .athar-editor-form label{font-weight:800;color:#3e5c76}
    .athar-editor-form input,.athar-editor-form textarea,.athar-editor-form select,.athar-review-note{width:100%;box-sizing:border-box;border:1px solid #d7e2ed;border-radius:10px;padding:10px;background:#fff;color:#24372f;font:inherit}
    .athar-editor-form button,.athar-management-action{border:0;border-radius:10px;padding:10px 14px;background:#315f91;color:white;font:700 14px Tajawal;cursor:pointer;margin:5px 4px 5px 0}
    .athar-management-list{display:grid;gap:12px;margin-top:12px}
    .athar-management-item{padding:14px;border:1px solid #dfe8f0;border-radius:14px;background:#fff}
    .athar-management-item h4{font-size:18px;margin:0 0 7px}
    .athar-management-badge{display:inline-block;padding:4px 9px;border-radius:18px;background:#eaf1f8;color:#315f91;font-size:12px;font-weight:800}
    .athar-management-meta{white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.8;margin:8px 0;color:#4b5f53}
    .athar-management-meta strong{color:#315f91}
    .athar-management-actions{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px}
    .athar-management-empty{padding:14px;border-radius:12px;background:#f3f6f8;color:#52665a}
    body.zad-dark .athar-management-item{background:#24343e;border-color:#40515b}
    body.zad-dark .athar-management-meta,body.zad-dark .athar-management-meta strong{color:#e1e9ed}
    body.zad-dark .athar-editor-form input,body.zad-dark .athar-editor-form textarea,body.zad-dark .athar-editor-form select,body.zad-dark .athar-review-note{background:#1e3039;color:#f0f5f1;border-color:#526572}
  `;
  document.head.append(style);
  document.addEventListener('click', event => {
    if (event.target?.id !== 'athar-owner-cancel-edit') return;
    editingItemId = null;
    $('#athar-owner-create')?.reset();
    $('#athar-owner-save').textContent = 'حفظ كمسودة';
    event.target.hidden = true;
    setStatus('تم إلغاء التعديل.');
  });
  document.addEventListener('submit', async event => {
    if (event.target?.id !== 'athar-owner-create') return;
    event.preventDefault();
    const button = $('#athar-owner-save');
    button.disabled = true;
    try {
      const client = await window.ZadAtharOwnerApi.getClient();
      const { data: userData, error: userError } = await client.auth.getUser();
      if (userError || !userData.user) throw userError || new Error('تعذّر التحقق من المستخدم');
      const value = id => $('#' + id).value.trim();
      const payload = {
        title:value('athar-new-title'), body:value('athar-new-body'),
        category:value('athar-new-category'), content_type:value('athar-new-type'),
        source_name:value('athar-new-source') || null, source_url:value('athar-new-url') || null,
        reference_text:value('athar-new-reference') || null,
        author_id:userData.user.id, status:'draft', approved_by:null, approved_at:null, published_at:null,
        updated_at:new Date().toISOString()
      };
      const result = editingItemId
        ? await client.from('athar_items').update(payload).eq('id', editingItemId).eq('author_id', userData.user.id)
        : await client.from('athar_items').insert(payload);
      if (result.error) throw result.error;
      editingItemId = null;
      event.target.reset();
      $('#athar-owner-save').textContent = 'حفظ كمسودة';
      $('#athar-owner-cancel-edit').hidden = true;
      setStatus('تم حفظ المحتوى كمسودة. ما زال غير منشور ويحتاج إرسالاً جديداً للمراجعة.');
      await load();
    } catch (error) { setStatus('تعذّر حفظ المسودة: ' + (error.message || 'خطأ غير معروف')); }
    finally { button.disabled = false; }
  });
})();