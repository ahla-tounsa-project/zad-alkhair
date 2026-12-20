/* Owner/reviewer sign-in for Athar.
   Uses a dedicated auth storage key so it never replaces the anonymous khatma session.
   This client has no sign-up flow and never grants roles from browser input. */
(() => {
  'use strict';
  const $ = (selector, root=document) => root.querySelector(selector);
  let client = null;
  let libraryPromise = null;
  let initialized = false;
  let activeRole = null;

  function status(message, isError=false) {
    const node = $('#athar-owner-status');
    if (!node) return;
    node.textContent = message;
    node.dataset.state = isError ? 'error' : 'info';
  }

  function loadSupabase() {
    if (window.supabase?.createClient) return Promise.resolve();
    if (libraryPromise) return libraryPromise;
    libraryPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.80.0/dist/umd/supabase.min.js';
      script.onload = resolve;
      script.onerror = () => {
        libraryPromise = null;
        reject(new Error('تعذّر تحميل مكتبة تسجيل الدخول. تثبّت من الاتصال وحاول من جديد.'));
      };
      document.head.appendChild(script);
    });
    return libraryPromise;
  }

  async function getClient() {
    await loadSupabase();
    const config = window.ZAD_SUPABASE_CONFIG;
    if (!config?.url || !config?.publishableKey || config.publishableKey.includes('PASTE_')) {
      throw new Error('إعدادات الاتصال غير مكتملة.');
    }
    if (!client) {
      client = window.supabase.createClient(config.url, config.publishableKey, {
        auth: {
          storageKey: 'zad-athar-owner-auth-v1',
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: false
        }
      });
    }
    return client;
  }

  window.ZadAtharOwnerApi = { getClient, getRole: () => activeRole };

  function renderSignedIn(role) {
    activeRole = role;
    const form = $('#athar-owner-login');
    const panel = $('#athar-owner-session');
    if (form) form.hidden = true;
    if (panel) panel.hidden = false;
    const roleLabel = $('#athar-owner-role');
    if (roleLabel) roleLabel.textContent = role === 'owner' ? 'مالك المحتوى' : 'مراجع محتوى';
    status('تم التحقق من الهوية. يمكنك الآن استخدام أدوات إدارة المحتوى وفق صلاحيتك.');
    window.dispatchEvent(new CustomEvent('zad:athar-owner-ready', { detail: { role } }));
  }

  async function acceptUser(user) {
    const role = user?.app_metadata?.athar_role;
    if (role !== 'owner' && role !== 'reviewer') {
      await client.auth.signOut({ scope: 'local' });
      throw new Error('الحساب صحيح، لكن لا يحمل صلاحية مالك أو مراجع معتمدة. لم يتم منح أي صلاحية تلقائياً.');
    }
    renderSignedIn(role);
  }

  async function initialize() {
    if (initialized) return;
    initialized = true;
    const tileGrid = $('#tools .tools-grid');
    const main = document.querySelector('main');
    if (!tileGrid || !main) return;

    const tile = document.createElement('div');
    tile.className = 'tile';
    tile.dataset.go = 'athar-owner';
    tile.setAttribute('role', 'button');
    tile.tabIndex = 0;
    tile.innerHTML = '<span class="shortcut-icon" aria-hidden="true">🔐</span><span>إدارة أثر الخير</span><p class="muted">دخول خاص للمالك والمراجع، دون تسجيل عام.</p>';
    tileGrid.appendChild(tile);

    const section = document.createElement('section');
    section.className = 'view';
    section.id = 'athar-owner';
    section.innerHTML = `
      <div class="card">
        <h2>🔐 إدارة أثر الخير</h2>
        <p class="muted">منطقة خاصة للمالك والمراجع. لا يوجد إنشاء حساب عام ولا يمكن منح الصلاحيات من الهاتف.</p>
        <form id="athar-owner-login" autocomplete="on">
          <label for="athar-owner-email">البريد الإلكتروني</label>
          <input id="athar-owner-email" name="email" type="email" autocomplete="username" required>
          <label for="athar-owner-password">كلمة المرور</label>
          <input id="athar-owner-password" name="password" type="password" autocomplete="current-password" required>
          <button id="athar-owner-submit" type="submit">تسجيل الدخول</button>
        </form>
        <div id="athar-owner-session" hidden>
          <p>تم التحقق من الصلاحية: <strong id="athar-owner-role"></strong></p>
          <button id="athar-owner-logout" type="button">تسجيل الخروج</button>
        </div>
        <p id="athar-owner-status" role="status" aria-live="polite">الدخول مخصّص لحساب تم إعداده مسبقاً من جهة موثوقة.</p>
      </div>`;
    main.appendChild(section);

    const form = $('#athar-owner-login');
    const submit = $('#athar-owner-submit');
    form.addEventListener('submit', async event => {
      event.preventDefault();
      submit.disabled = true;
      status('جاري التحقق من بيانات الدخول...');
      try {
        const auth = await getClient();
        const email = $('#athar-owner-email').value.trim();
        const password = $('#athar-owner-password').value;
        const { data, error } = await auth.auth.signInWithPassword({ email, password });
        if (error) throw error;
        await acceptUser(data.user);
        $('#athar-owner-password').value = '';
      } catch (error) {
        status(error?.message || 'تعذّر تسجيل الدخول. راجع البيانات وحاول من جديد.', true);
      } finally {
        submit.disabled = false;
      }
    });

    $('#athar-owner-logout').addEventListener('click', async () => {
      try {
        const auth = await getClient();
        const { error } = await auth.auth.signOut({ scope: 'local' });
        if (error) throw error;
        activeRole = null;
        window.dispatchEvent(new CustomEvent('zad:athar-owner-logout'));
        $('#athar-owner-session').hidden = true;
        $('#athar-owner-login').hidden = false;
        status('تم تسجيل الخروج من حساب الإدارة فقط. جلسة الختمة لم تتأثر.');
      } catch (error) {
        status(error?.message || 'تعذّر تسجيل الخروج.', true);
      }
    });

    try {
      const auth = await getClient();
      const { data: sessionData, error: sessionError } = await auth.auth.getSession();
      if (sessionError) throw sessionError;
      if (sessionData.session) {
        const { data, error } = await auth.auth.getUser();
        if (error) throw error;
        if (data.user) await acceptUser(data.user);
      }
    } catch (error) {
      status(error?.message || 'تعذّر التحقق من الجلسة المحفوظة.', true);
    }
  }

  initialize();
})();
