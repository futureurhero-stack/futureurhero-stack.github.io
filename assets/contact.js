// '문의' 링크(mailto:)를 누르면 메일 앱을 바로 여는 대신 고르는 창을 띄운다.
// 메일 앱을 설정하지 않은 PC 에서는 '계정 추가' 창만 떠서 문의를 못 하기 때문.
// 이 파일이 안 불리면 링크는 예전처럼 메일 앱을 연다.
(function () {
  var links = document.querySelectorAll('a[href^="mailto:"]');
  if (!links.length || !window.HTMLDialogElement) return;
  var mail = links[0].getAttribute('href').slice(7);

  var css = document.createElement('style');
  css.textContent =
    '.contact{width:min(400px,calc(100% - 32px));padding:28px;border:0;border-radius:22px;background:#fff;color:#15172b;box-shadow:0 30px 80px rgba(20,22,40,.3);font:inherit;word-break:keep-all}' +
    '.contact::backdrop{background:rgba(18,19,24,.55)}' +
    '.contact h2{margin:0;font-size:22px;line-height:1.35;letter-spacing:-.02em}' +
    '.contact p{margin:8px 0 18px;font-size:15px;line-height:1.6;color:#4a4d63}' +
    '.contact .addr{display:block;margin-bottom:14px;padding:13px 14px;border-radius:12px;background:#f6f7fb;font-size:16px;font-weight:650;overflow-wrap:anywhere;user-select:all}' +
    '.contact .act{box-sizing:border-box;display:block;width:100%;margin-top:8px;padding:13px;border:0;border-radius:12px;background:#f0f1f7;color:#15172b;font:inherit;font-size:15px;font-weight:650;line-height:1.3;text-align:center;text-decoration:none;cursor:pointer}' +
    '.contact .act:hover{background:#e6e8f2}.contact .act.main{background:#4c58d6;color:#fff}.contact .act.main:hover{background:#3a44b8}' +
    '.contact .act.close{background:none;color:#686b80;margin-top:4px}.contact .act.close:hover{color:#15172b}' +
    '.contact :focus-visible{outline:2px solid #4c58d6;outline-offset:2px}';
  document.head.appendChild(css);

  var box = document.createElement('dialog');
  box.className = 'contact';
  box.setAttribute('aria-labelledby', 'contact-title');
  box.innerHTML =
    '<h2 id="contact-title">무엇이든 편하게 물어보세요</h2>' +
    '<p>불편한 점이나 궁금한 점을 메일로 보내 주세요.</p>' +
    '<span class="addr"></span>' +
    '<button type="button" class="act main">메일 주소 복사</button>' +
    '<a class="act" target="_blank" rel="noopener">Gmail로 쓰기</a>' +
    '<a class="act">메일 앱으로 쓰기</a>' +
    '<button type="button" class="act close">닫기</button>';
  document.body.appendChild(box);

  var copy = box.querySelector('.main'), acts = box.querySelectorAll('a');
  box.querySelector('.addr').textContent = mail;
  acts[0].href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(mail);
  acts[1].href = 'mailto:' + mail;
  copy.addEventListener('click', function () {
    function show(ok) {
      copy.textContent = ok ? '복사했어요' : '위 주소를 길게 눌러 복사해 주세요';
      setTimeout(function () { copy.textContent = '메일 주소 복사'; }, 2000);
    }
    if (!navigator.clipboard) return show(false);
    navigator.clipboard.writeText(mail).then(function () { show(true); }, function () { show(false); });
  });
  box.querySelector('.close').addEventListener('click', function () { box.close(); });
  // 창 바깥을 눌러도 닫힌다
  box.addEventListener('click', function (e) {
    var r = box.getBoundingClientRect();
    if (e.target === box && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) box.close();
  });
  links.forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); box.showModal(); });
  });
})();
