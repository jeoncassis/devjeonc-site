// assets/i18n.js - Lightweight internationalization (ko / en) for devjeonc-site
(function() {
  'use strict';

  var DICT = {
    ko: {
      // Common / Navigation
      home_link: '← 홈',
      site_title: 'Commons Lab',
      dev_sub: 'Android & Windows app developer',
      loading: '불러오는 중…',
      write: '글쓰기',
      save: '저장',
      submit: '등록',
      cancel: '취소',
      edit: '수정',
      delete: '삭제',
      saved: '저장했어요.',
      updated: '수정했어요.',
      date_created: '작성',
      date_edited: '수정',
      confirm_delete: '이 글을 삭제할까요? 되돌릴 수 없어요.',
      label_title: '제목',
      label_body: '내용',
      post_edit_title: '글 수정',
      post_edited_tag: '수정됨',
      err_invalid_url: '잘못된 주소예요.',
      err_post_not_found: '글을 찾을 수 없어요. 삭제되었을 수 있어요.',
      err_title_required: '제목을 적어 주세요.',

      // index.html
      home_title: 'Commons Lab',
      home_desc: '일상에 작은 도움이 되는 앱을 만드는 Commons Lab입니다.',
      home_btn_about: '개발자 소개',
      home_btn_apps: '앱 보러가기',
      home_btn_guestbook: '방명록',

      // about/index.html & about/post.html
      about_title: '개발자 소개 — Commons Lab',
      about_h1: '개발자 소개',
      about_back_link: '← 개발자 소개',
      about_photo: '사진',
      about_empty_intro: '아직 소개글이 없어요.',
      about_empty_board: '아직 글이 없어요.',
      about_photo_change: '사진 바꾸기 (선택)',
      about_intro_label: '소개글',
      about_intro_edit: '소개 수정',
      about_board_notice: '공지사항 및 알림',
      about_board_news: '최신 뉴스',
      about_board_word: '개발자의 한마디',
      about_err_photo: '사진을 읽지 못했어요.',
      about_err_owner_only: '글쓰기와 수정은 개발자만 할 수 있어요.',
      post_write_title: '{board} — 글쓰기',

      // apps/index.html
      apps_title: 'Commons Lab 앱 목록',
      apps_h1: '앱 목록',
      apps_sec_android: 'Android',
      apps_sec_windows: 'Windows PC',
      apps_dl_btn: '다운로드',
      apps_win_note: 'Windows 10/11용입니다. 압축을 풀고 exe를 실행하세요. 처음 실행할 때 "Windows의 PC 보호" 창이 뜨면 <b>추가 정보 → 실행</b>을 누르세요.',
      apps_ko_only_note: '',

      // Android App Names (exact matches)
      app_weather: '날씨알리미 - 노르웨이 기상청 예보',
      app_brain: '두뇌마스터: 스도쿠 & 퍼즐 IQ',
      app_lotto_cam: '로또 카메라 - 안 되는 번호 지우개',
      app_manner_cam: '매너 카메라',
      app_video_maker: '비디오 메이커',
      app_saju: '사주와운세',
      app_sudoku: '스도쿠게임',
      app_space_guard: '스페이스가드',
      app_unused_cleaner: '안 쓰는 앱 정리 - 오래된 앱 찾아 삭제',
      app_rental: '임대주택 알리미',
      app_political: '정치저울 - 좌우 언론 비교',
      app_stock: '주식위젯',
      app_coin: '코인차트위젯',
      app_lotto_ai: 'AI 로또번호추천',
      app_led: 'LED 전광판 - 응원 메시지 보드',
      app_mbti: 'MBTI 테스트 - 64유형 성격 분석',

      // Windows PC App Names & Descriptions
      app_win_capture: '화면 캡처',
      app_win_capture_desc: '드래그로 영역을 캡처해 바로 붙여넣기',
      app_win_monitor: 'PC 모니터',
      app_win_monitor_desc: 'CPU·메모리·GPU·온도 실시간 그래프, 트레이 표시, 과부하 알림',
      app_win_cleaner: '오래된 파일 정리기',
      app_win_cleaner_desc: '폴더 속 오래된 파일을 찾아 일반·완전 삭제',

      // Downloads count
      dl_count_one: '다운로드 {count}회',
      dl_count_other: '다운로드 {count}회',

      // guestbook/index.html & guestbook/post.html
      gb_title: '방명록 — Commons Lab',
      gb_h1: '방명록',
      gb_sub: '누구나 글을 남길 수 있어요. 제목을 누르면 내용을 볼 수 있어요.',
      gb_empty: '아직 글이 없어요. 첫 글을 남겨 주세요!',
      gb_back_link: '← 방명록 목록',
      gb_label_name: '이름',
      gb_ph_name: '이름 또는 별명',
      gb_ph_body: '하고 싶은 말을 자유롭게 남겨 주세요',
      gb_device_note: '쓴 글은 같은 기기·같은 브라우저에서만 나중에 수정하거나 지울 수 있어요.',
      gb_err_all_fields: '이름, 제목, 내용을 모두 적어 주세요.',
      gb_comments_header: '댓글',
      gb_comment_ph: '개발자 댓글 (관리자만 쓸 수 있어요)',
      gb_comment_submit: '댓글 등록',
      gb_comment_note: '댓글은 개발자만 남길 수 있어요.',
      gb_no_comments: '아직 댓글이 없어요.',
      gb_delete_comment: '댓글 삭제',
      confirm_delete_comment: '이 댓글을 삭제할까요?',
      developer: '개발자',

      // Admin / Auth (assets/fb.js)
      admin_logged_in: '관리자로 로그인됨 · ',
      admin_logout: '로그아웃',
      admin_login: '관리자 로그인',

      // Errors (assets/fb.js)
      err_perm: '권한이 없어요. (내가 쓴 글이 아니거나, 관리자만 할 수 있는 작업이에요)',
      err_popup_closed: '로그인 창이 닫혔어요.',
      err_network: '인터넷 연결을 확인해 주세요.',
      err_generic: '문제가 생겼어요. 잠시 후 다시 시도해 주세요.'
    },
    en: {
      // Common / Navigation
      home_link: '← Home',
      site_title: "Commons Lab",
      dev_sub: 'Android & Windows app developer',
      loading: 'Loading…',
      write: 'New Post',
      save: 'Save',
      submit: 'Submit',
      cancel: 'Cancel',
      edit: 'Edit',
      delete: 'Delete',
      saved: 'Saved.',
      updated: 'Changes saved.',
      date_created: 'Created',
      date_edited: 'Edited',
      confirm_delete: 'Delete this post? This cannot be undone.',
      label_title: 'Title',
      label_body: 'Content',
      post_edit_title: 'Edit Post',
      post_edited_tag: 'edited',
      err_invalid_url: 'Invalid link or address.',
      err_post_not_found: 'Post not found. It may have been deleted.',
      err_title_required: 'Please enter a title.',

      // index.html
      home_title: "Commons Lab",
      home_desc: "Commons Lab makes apps that lend a small hand in everyday life.",
      home_btn_about: 'About Developer',
      home_btn_apps: 'View Apps',
      home_btn_guestbook: 'Guestbook',

      // about/index.html & about/post.html
      about_title: "About Developer — Commons Lab",
      about_h1: 'About Developer',
      about_back_link: '← About Developer',
      about_photo: 'Photo',
      about_empty_intro: 'No bio yet.',
      about_empty_board: 'No posts yet.',
      about_photo_change: 'Change photo (optional)',
      about_intro_label: 'Bio',
      about_intro_edit: 'Edit Bio',
      about_board_notice: 'Notices & Alerts',
      about_board_news: 'Latest News',
      about_board_word: "Developer's Word",
      about_err_photo: 'Failed to read photo.',
      about_err_owner_only: 'Only the developer can write or edit posts.',
      post_write_title: '{board} — New Post',

      // apps/index.html
      apps_title: "Commons Lab Apps",
      apps_h1: 'Apps',
      apps_sec_android: 'Android',
      apps_sec_windows: 'Windows PC',
      apps_dl_btn: 'Download',
      apps_win_note: 'For Windows 10/11. Unzip and run the exe. If "Windows protected your PC" appears on first run, click <b>More info → Run anyway</b>.',
      apps_ko_only_note: 'Most apps are in Korean.',

      // Android App Names (exact matches from prompt)
      app_weather: 'Weather Alert - Norwegian Met Forecast',
      app_brain: 'Brain Master: Sudoku & Puzzle IQ',
      app_lotto_cam: 'Lotto Camera - Losing Number Eraser',
      app_manner_cam: 'Manner Camera (Silent Camera)',
      app_video_maker: 'Video Maker',
      app_saju: 'Saju & Fortune',
      app_sudoku: 'Sudoku Game',
      app_space_guard: 'Space Guard',
      app_unused_cleaner: 'Unused App Cleaner',
      app_rental: 'Rental Housing Alert (Korea)',
      app_political: 'Political Scale - Left vs Right News',
      app_stock: 'Stock Widget',
      app_coin: 'Coin Chart Widget',
      app_lotto_ai: 'AI Lotto Number Picker',
      app_led: 'LED Board - Cheering Message Sign',
      app_mbti: 'MBTI Test - 64-Type Personality',

      // Windows PC App Names & Descriptions
      app_win_capture: 'Screen Capture',
      app_win_capture_desc: 'Drag to capture screen area and paste immediately',
      app_win_monitor: 'PC Monitor',
      app_win_monitor_desc: 'Real-time graphs for CPU, RAM, GPU & temp, tray icon, high load alerts',
      app_win_cleaner: 'Old File Cleaner',
      app_win_cleaner_desc: 'Find old files in folders and delete normally or permanently',

      // Downloads count
      dl_count_one: '{count} download',
      dl_count_other: '{count} downloads',

      // guestbook/index.html & guestbook/post.html
      gb_title: "Guestbook — Commons Lab",
      gb_h1: 'Guestbook',
      gb_sub: 'Anyone can leave a message. Click a title to view the post.',
      gb_empty: 'No messages yet. Be the first to leave one!',
      gb_back_link: '← Guestbook',
      gb_label_name: 'Name',
      gb_ph_name: 'Name or nickname',
      gb_ph_body: 'Feel free to leave any message',
      gb_device_note: 'Posts can only be edited or deleted later from the same device and browser.',
      gb_err_all_fields: 'Please fill in name, title, and content.',
      gb_comments_header: 'Comments',
      gb_comment_ph: 'Developer comment (admin only)',
      gb_comment_submit: 'Post Comment',
      gb_comment_note: 'Only the developer can leave comments.',
      gb_no_comments: 'No comments yet.',
      gb_delete_comment: 'Delete Comment',
      confirm_delete_comment: 'Delete this comment?',
      developer: 'Developer',

      // Admin / Auth (assets/fb.js)
      admin_logged_in: 'Logged in as admin · ',
      admin_logout: 'Log out',
      admin_login: 'Admin login',

      // Errors (assets/fb.js)
      err_perm: 'Permission denied. (You can only edit your own posts, or admin only)',
      err_popup_closed: 'Login window closed.',
      err_network: 'Please check your network connection.',
      err_generic: 'Something went wrong. Please try again later.'
    }
  };

  function getStoredLang() {
    try {
      var saved = localStorage.getItem('lang');
      if (saved === 'ko' || saved === 'en') return saved;
    } catch (e) {}
    var nav = (typeof navigator !== 'undefined' && navigator.language ? navigator.language : '').toLowerCase();
    return nav.indexOf('ko') === 0 ? 'ko' : 'en';
  }

  var currentLang = getStoredLang();
  var listeners = [];

  function t(key, vars) {
    var dict = DICT[currentLang] || DICT.ko;
    var str = dict && Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : undefined;
    if (str === undefined) {
      str = DICT.ko && Object.prototype.hasOwnProperty.call(DICT.ko, key) ? DICT.ko[key] : key;
    }
    if (typeof str !== 'string') return str;
    if (vars && typeof vars === 'object') {
      var keys = Object.keys(vars);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        str = str.replace(new RegExp('\\{' + k + '\\}', 'g'), vars[k]);
      }
    }
    return str;
  }

  function formatDownloads(count) {
    var num = typeof count === 'number' ? count : parseInt(count, 10);
    if (isNaN(num)) num = 0;
    var locale = currentLang === 'ko' ? 'ko-KR' : 'en-US';
    var formattedNum = num.toLocaleString(locale);
    var key = num === 1 ? 'dl_count_one' : 'dl_count_other';
    return t(key, { count: formattedNum });
  }

  function updateSwitchUI() {
    var sw = document.getElementById('lang-switch');
    if (!sw) return;
    var koBtn = sw.querySelector('[data-lang="ko"]');
    var enBtn = sw.querySelector('[data-lang="en"]');
    if (koBtn) {
      koBtn.setAttribute('aria-pressed', String(currentLang === 'ko'));
      koBtn.classList.toggle('active', currentLang === 'ko');
    }
    if (enBtn) {
      enBtn.setAttribute('aria-pressed', String(currentLang === 'en'));
      enBtn.classList.toggle('active', currentLang === 'en');
    }
  }

  function apply() {
    if (document.documentElement) {
      document.documentElement.lang = currentLang;
    }

    // Title element
    var titleEl = document.querySelector('title');
    if (titleEl) {
      var titleKey = titleEl.getAttribute('data-i18n-title') || titleEl.getAttribute('data-i18n');
      if (titleKey) {
        document.title = t(titleKey);
      }
    }

    // Meta description
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      var metaKey = metaDesc.getAttribute('data-i18n');
      if (metaKey) {
        metaDesc.setAttribute('content', t(metaKey));
      }
    }

    // data-i18n (textContent)
    var textEls = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < textEls.length; i++) {
      var el = textEls[i];
      if (el === titleEl || el === metaDesc) continue;
      var k = el.getAttribute('data-i18n');
      if (k) el.textContent = t(k);
    }

    // data-i18n-html (innerHTML for trusted markup e.g. <b>)
    var htmlEls = document.querySelectorAll('[data-i18n-html]');
    for (var j = 0; j < htmlEls.length; j++) {
      var hEl = htmlEls[j];
      var hk = hEl.getAttribute('data-i18n-html');
      if (hk) hEl.innerHTML = t(hk);
    }

    // data-i18n-placeholder
    var phEls = document.querySelectorAll('[data-i18n-placeholder]');
    for (var p = 0; p < phEls.length; p++) {
      var pEl = phEls[p];
      var pk = pEl.getAttribute('data-i18n-placeholder');
      if (pk) pEl.placeholder = t(pk);
    }

    // data-i18n-title
    var ttEls = document.querySelectorAll('[data-i18n-title]');
    for (var m = 0; m < ttEls.length; m++) {
      var mEl = ttEls[m];
      if (mEl === titleEl) continue;
      var mk = mEl.getAttribute('data-i18n-title');
      if (mk) mEl.title = t(mk);
    }

    // data-i18n-aria
    var ariaEls = document.querySelectorAll('[data-i18n-aria]');
    for (var a = 0; a < ariaEls.length; a++) {
      var aEl = ariaEls[a];
      var ak = aEl.getAttribute('data-i18n-aria');
      if (ak) aEl.setAttribute('aria-label', t(ak));
    }

    updateSwitchUI();
  }

  function set(lang) {
    if (lang !== 'ko' && lang !== 'en') return;
    currentLang = lang;
    try {
      localStorage.setItem('lang', lang);
    } catch (e) {}

    apply();

    for (var i = 0; i < listeners.length; i++) {
      try {
        listeners[i](currentLang);
      } catch (err) {
        if (typeof console !== 'undefined' && console.error) console.error(err);
      }
    }
  }

  function onChange(fn) {
    if (typeof fn === 'function') listeners.push(fn);
  }

  function injectStyles() {
    if (document.getElementById('lang-switch-style')) return;
    var style = document.createElement('style');
    style.id = 'lang-switch-style';
    style.textContent = [
      '.lang-switch { position: fixed; top: 14px; right: 16px; z-index: 9999; display: inline-flex; align-items: center; gap: 6px; font-size: 0.82rem; background: rgba(255, 255, 255, 0.95); padding: 3px 8px; border-radius: 6px; border: 1px solid #e3e6ec; box-shadow: 0 1px 3px rgba(0,0,0,0.06); }',
      '.lang-switch .lang-btn { background: none; border: none; padding: 2px 4px; font-size: inherit; font-family: inherit; color: #666; cursor: pointer; line-height: 1.2; border-radius: 4px; text-decoration: none; }',
      '.lang-switch .lang-btn:hover { color: #1a5fb4; }',
      '.lang-switch .lang-btn.active, .lang-switch .lang-btn[aria-pressed="true"] { font-weight: 700; text-decoration: underline; color: #1a5fb4; }',
      '.lang-switch .lang-divider { color: #ccc; user-select: none; font-size: 0.75rem; }',
      '@media (prefers-color-scheme: dark) {',
      '  .lang-switch { background: rgba(30, 32, 36, 0.95); border-color: #444; box-shadow: 0 1px 3px rgba(0,0,0,0.3); }',
      '  .lang-switch .lang-btn { color: #aaa; }',
      '  .lang-switch .lang-btn:hover { color: #62a0ea; }',
      '  .lang-switch .lang-btn.active, .lang-switch .lang-btn[aria-pressed="true"] { color: #62a0ea; }',
      '  .lang-switch .lang-divider { color: #555; }',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  function injectSwitch() {
    if (document.getElementById('lang-switch')) return;
    injectStyles();

    var nav = document.createElement('nav');
    nav.id = 'lang-switch';
    nav.className = 'lang-switch';
    nav.setAttribute('aria-label', 'Language');

    var koBtn = document.createElement('button');
    koBtn.type = 'button';
    koBtn.className = 'lang-btn' + (currentLang === 'ko' ? ' active' : '');
    koBtn.setAttribute('data-lang', 'ko');
    koBtn.setAttribute('aria-pressed', String(currentLang === 'ko'));
    koBtn.textContent = '한국어';
    koBtn.onclick = function() { set('ko'); };

    var sep = document.createElement('span');
    sep.className = 'lang-divider';
    sep.setAttribute('aria-hidden', 'true');
    sep.textContent = '|';

    var enBtn = document.createElement('button');
    enBtn.type = 'button';
    enBtn.className = 'lang-btn' + (currentLang === 'en' ? ' active' : '');
    enBtn.setAttribute('data-lang', 'en');
    enBtn.setAttribute('aria-pressed', String(currentLang === 'en'));
    enBtn.textContent = 'English';
    enBtn.onclick = function() { set('en'); };

    nav.appendChild(koBtn);
    nav.appendChild(sep);
    nav.appendChild(enBtn);

    if (document.body) {
      document.body.appendChild(nav);
    }
  }

  function init() {
    injectSwitch();
    apply();
  }

  // Set html lang early
  if (document.documentElement) {
    document.documentElement.lang = currentLang;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.I18N = {
    get lang() { return currentLang; },
    set lang(v) { set(v); },
    t: t,
    set: set,
    onChange: onChange,
    apply: apply,
    formatDownloads: formatDownloads
  };
})();
