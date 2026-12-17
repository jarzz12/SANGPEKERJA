// Data lowongan di bawah ini adalah data contoh untuk prototype, bukan lowongan terverifikasi.
const jobs = [
 {id:1,initial:'NK',company:'Nusa Kreatif',role:'Social Media Intern',field:'Marketing',type:'Magang',place:'Denpasar, Bali',mode:'Hybrid',pay:'Rp1–2 juta / bulan',desc:'Membantu tim kreatif merancang kalender konten, mengelola media sosial, dan membaca performa kampanye digital.',req:['Mahasiswa aktif atau fresh graduate','Memahami media sosial dan tren konten','Mampu menulis caption dengan baik','Portofolio menjadi nilai tambah'],deadline:'30 Januari 2027'},
 {id:2,initial:'BA',company:'Bali Artha Group',role:'Finance Administration',field:'Finance',type:'Full-time',place:'Badung, Bali',mode:'On-site',pay:'Rp3–4 juta / bulan',desc:'Mendukung pencatatan transaksi, pengarsipan dokumen keuangan, dan penyusunan laporan administrasi.',req:['Pendidikan minimal D3/S1 bidang terkait','Teliti dan memahami dasar Excel','Mampu bekerja terstruktur'],deadline:'5 Februari 2027'},
 {id:3,initial:'LN',company:'Loka Niaga',role:'Business Development Intern',field:'Business',type:'Magang',place:'Denpasar, Bali',mode:'Hybrid',pay:'Uang saku tersedia',desc:'Mendukung riset pasar, pemetaan calon mitra, dan pengembangan strategi pertumbuhan bisnis lokal.',req:['Mahasiswa semester 4 ke atas','Tertarik pada bisnis dan riset pasar','Komunikatif dan mampu bekerja dalam tim'],deadline:'12 Februari 2027'},
 {id:4,initial:'DK',company:'DigiKita Studio',role:'Junior Web Assistant',field:'Technology',type:'Part-time',place:'Remote',mode:'Remote',pay:'Rp1,5–2,5 juta / bulan',desc:'Membantu pembaruan konten website, pengecekan tampilan, dan dokumentasi kebutuhan tim digital.',req:['Memahami dasar HTML dan CSS','Teliti saat melakukan pengecekan','Memiliki laptop dan koneksi internet'],deadline:'20 Februari 2027'},
 {id:5,initial:'SH',company:'Samudra Hospitality',role:'Guest Relation Trainee',field:'Administration',type:'Magang',place:'Sanur, Bali',mode:'On-site',pay:'Uang saku tersedia',desc:'Mendukung pelayanan tamu, administrasi reservasi, dan koordinasi kebutuhan operasional harian.',req:['Mahasiswa aktif bidang terkait','Memiliki komunikasi yang baik','Mampu berbahasa Inggris dasar'],deadline:'28 Februari 2027'},
 {id:6,initial:'RT',company:'Ruang Tumbuh',role:'Business Operations Associate',field:'Business',type:'Full-time',place:'Denpasar, Bali',mode:'On-site',pay:'Rp3,5–4,5 juta / bulan',desc:'Membantu koordinasi operasional, pencatatan proses kerja, dan evaluasi layanan bisnis.',req:['Lulusan baru dipersilakan melamar','Mampu menggunakan spreadsheet','Terorganisir dan komunikatif'],deadline:'10 Maret 2027'}
];
const guideData = {
 cv:{label:'CAREER BASICS',title:'CV yang bercerita',body:'<p>CV membantu perekrut memahami pengalaman dan kemampuan yang bisa kamu bawa.</p><h3>Bagian penting CV</h3><ul><li>Identitas dan kontak profesional.</li><li>Ringkasan profil singkat.</li><li>Pendidikan dan pengalaman organisasi.</li><li>Proyek kuliah, kepanitiaan, atau kegiatan sukarela.</li><li>Keterampilan yang relevan dengan posisi.</li></ul><h3>Tips untuk mahasiswa</h3><p>Belum punya pengalaman kerja bukan berarti CV harus kosong. Ceritakan proyek kuliah, organisasi, atau karya yang menunjukkan tanggung jawabmu. Sesuaikan CV dengan posisi yang dituju.</p>'},
 communication:{label:'SOFT SKILLS',title:'Komunikasi profesional',body:'<p>Komunikasi profesional adalah kemampuan menyampaikan informasi secara jelas, sopan, dan sesuai konteks.</p><h3>Latihan sederhana</h3><ul><li>Perkenalkan diri dalam 30–60 detik.</li><li>Sampaikan ide dengan runtut.</li><li>Dengarkan lawan bicara sampai selesai.</li><li>Gunakan bahasa yang jelas dalam email dan pesan kerja.</li></ul><h3>Contoh pembuka</h3><p>“Selamat pagi, saya ... mahasiswa Manajemen yang tertarik pada bidang ... Saya sedang mengembangkan kemampuan ... dan ingin belajar lebih jauh melalui kesempatan ini.”</p>'},
 interview:{label:'INTERVIEW PREPARATION',title:'Siap menghadapi interview',body:'<p>Wawancara membantu perusahaan mengenal motivasi, cara berpikir, dan pengalaman kandidat.</p><h3>Pertanyaan yang sering muncul</h3><ul><li>Ceritakan tentang diri kamu.</li><li>Apa yang kamu ketahui tentang perusahaan ini?</li><li>Apa kekuatan yang relevan dengan posisi ini?</li><li>Ceritakan tantangan yang pernah kamu hadapi.</li><li>Apa yang ingin kamu pelajari dari posisi ini?</li></ul><h3>Gunakan pola STAR</h3><p>Situation, Task, Action, dan Result. Berikan contoh nyata, jujur, dan singkat.</p>'}
};
const $ = selector => document.querySelector(selector);
const STORAGE = {saved:'sp_saved_jobs',applications:'sp_demo_applications',profile:'sp_demo_profile',partners:'sp_demo_partners'};
const readStore = key => { try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; } };
let showAll = false, toastTimer;
function showToast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2600);}
function updateSavedCount(){$('#savedCount').textContent=readStore(STORAGE.saved).length;}
function renderJobs(){
 const query=$('#searchInput').value.toLowerCase().trim(),category=$('#categoryFilter').value,type=$('#typeFilter').value,saved=readStore(STORAGE.saved);
 let filtered=jobs.filter(job=>[job.role,job.company,job.field,job.place].join(' ').toLowerCase().includes(query)&&(!category||job.field===category)&&(!type||job.type===type));
 if(!showAll&&!query&&!category&&!type)filtered=filtered.slice(0,3);
 $('#resultCount').textContent=`Menampilkan ${filtered.length} dari ${jobs.length} peluang`;
 $('#jobGrid').innerHTML=filtered.map(job=>`<article class="job-card" data-field="${job.field}"><div class="job-top"><div class="company-mark">${job.initial}</div><button class="save-button ${saved.includes(job.id)?'saved':''}" data-save="${job.id}" aria-label="Simpan lowongan">${saved.includes(job.id)?'♥':'♡'}</button></div><span class="tag">${job.type}, ${job.field}</span><h3>${job.role}</h3><div class="company-name">${job.company}</div><div class="job-meta"><span>⌖ ${job.place}</span><span>◷ ${job.mode}</span></div><div class="job-bottom"><strong>${job.pay}</strong><button class="detail-button" data-detail="${job.id}">Lihat detail</button></div></article>`).join('');
 $('#emptyState').classList.toggle('hidden',filtered.length>0);$('#jobGrid').classList.toggle('hidden',filtered.length===0);
 $('#showAllButton').classList.toggle('hidden',Boolean(query||category||type||showAll));
}
function openModal(html){$('.modal').classList.remove('modal-profile');$('#modalContent').innerHTML=html;$('#modalBackdrop').classList.remove('hidden');document.body.style.overflow='hidden';}
function closeModal(){$('#modalBackdrop').classList.add('hidden');document.body.style.overflow='';}
function showJobDetail(id){const job=jobs.find(item=>item.id===Number(id));if(!job)return;openModal(`<div class="kicker">${job.type}, ${job.field}</div><h2 id="modalTitle">${job.role}</h2><p><b>${job.company}</b> · ${job.place} · ${job.mode}</p><p>${job.desc}</p><h3>Kualifikasi</h3><ul>${job.req.map(item=>`<li>${item}</li>`).join('')}</ul><p><b>Kompensasi:</b> ${job.pay}<br><b>Batas pendaftaran:</b> ${job.deadline}</p><button class="button button-dark submit-button" data-apply="${job.id}">Ajukan lamaran</button>`);}
function showApplicationForm(id){const job=jobs.find(item=>item.id===Number(id));if(!job)return;openModal(`<div class="kicker">APPLICATION FORM</div><h2 id="modalTitle">Ajukan lamaran</h2><p>Posisi: <b>${job.role}</b> — ${job.company}. Ini formulir simulasi untuk prototype.</p><form id="applicationForm" data-job="${job.id}"><label class="field"><span>Nama lengkap</span><input name="name" required maxlength="70"></label><label class="field"><span>Email aktif</span><input name="email" type="email" required></label><label class="field"><span>Asal kampus</span><input name="campus" required></label><label class="field"><span>Catatan untuk perekrut</span><textarea name="note" maxlength="500"></textarea></label><div class="upload"><b>Foto CV</b><label class="drop"><input type="file" id="cvFile" accept="image/*,application/pdf" required><span class="drop-icon" aria-hidden="true">↑</span><span class="drop-text" data-empty="Pilih foto atau PDF CV (maks. 5 MB)">Pilih foto atau PDF CV (maks. 5 MB)</span></label><img class="drop-preview hidden" alt="Pratinjau Foto CV"></div><div class="upload"><b>Portofolio</b><label class="drop"><input type="file" id="portfolioFile" accept="image/*,application/pdf"><span class="drop-icon" aria-hidden="true">↑</span><span class="drop-text" data-empty="Pilih foto atau PDF karya (opsional, maks. 5 MB)">Pilih foto atau PDF karya (opsional, maks. 5 MB)</span></label><img class="drop-preview hidden" alt="Pratinjau Portofolio"></div><button class="button button-dark submit-button">Kirim lamaran simulasi</button></form><p>Data dan file hanya tersimpan di browser ini, belum dikirim ke perusahaan.</p>`);const profile=readStore(STORAGE.profile);if(profile.name){$('#applicationForm [name=name]').value=profile.name;$('#applicationForm [name=email]').value=profile.email;}}
function showGuide(key){const guide=guideData[key];if(!guide)return;openModal(`<div class="kicker">${guide.label}</div><h2 id="modalTitle">${guide.title}</h2><div class="guide-content">${guide.body}</div><button class="button button-dark submit-button" id="finishGuide">Saya mengerti ✓</button>`);}
function showProfileForm(){
 const profile=readStore(STORAGE.profile),isNew=!profile.name;
 openModal(`<div class="kicker">YOUR CAREER SPACE</div><h2 id="modalTitle">${isNew?'Mulai bangun profilmu.':'Ubah profilmu.'}</h2><p>Isi profil sederhana untuk simulasi penggunaan SangPekerja.</p><form id="profileForm" data-new="${isNew}"><div class="photo-field"><label class="photo-pick"><input type="file" id="photoInput" accept="image/*"><span class="photo-preview" id="photoPreview" aria-hidden="true">＋</span><span class="photo-text"><b>Foto profil</b><small id="photoHint">Klik untuk memilih foto (opsional)</small></span></label><button type="button" id="photoRemove" class="hidden">Hapus</button></div><input type="hidden" name="photo" id="photoData"><label class="field"><span>Nama lengkap</span><input name="name" required maxlength="70" pattern=".*\\S.*"></label><label class="field"><span>Email</span><input name="email" type="email" required></label><label class="field"><span>Status</span><select name="status"><option>Mahasiswa aktif</option><option>Fresh graduate</option><option>Siswa tingkat akhir</option></select></label><label class="field"><span>Bidang minat</span><select name="interest"><option>Business</option><option>Marketing</option><option>Finance</option><option>Technology</option><option>Administration</option></select></label><button class="button button-dark submit-button">${isNew?'Daftar sekarang':'Simpan perubahan'}</button></form>${isNew?'<button type="button" class="switch-button" id="toLogin">Sudah punya akun? Masuk</button>':'<div class="account-actions"><button type="button" class="button button-outline" id="logoutButton">Keluar (log out)</button><button type="button" class="logout-button" id="deleteAccount">Hapus akun</button></div>'}<p>Profil dan foto disimpan secara lokal di browser ini.</p>`);
 $('.modal').classList.add('modal-profile');
 const form=$('#profileForm');
 if(!isNew)['name','email','status','interest','photo'].forEach(key=>{if(profile[key])form.elements[key].value=profile[key];});
 showPhotoPreview($('#photoData').value);
}
function showPhotoPreview(data){
 const preview=$('#photoPreview'),has=data.startsWith('data:image/');
 preview.style.backgroundImage=has?`url("${data}")`:'';
 preview.textContent=has?'':'＋';
 $('#photoHint').textContent=has?'Klik untuk mengganti foto':'Klik untuk memilih foto (opsional)';
 $('#photoRemove').classList.toggle('hidden',!has);
}
function showSavedJobs(){const ids=readStore(STORAGE.saved),list=jobs.filter(job=>ids.includes(job.id));openModal(`<div class="kicker">YOUR SHORTLIST</div><h2 id="modalTitle">Peluang tersimpan</h2>${list.length?list.map(job=>`<p><b>${job.role}</b><br>${job.company} · ${job.place} <button class="detail-button" data-detail="${job.id}">Lihat detail</button></p>`).join(''):'<p>Belum ada lowongan tersimpan. Tekan ikon hati pada kartu lowongan.</p>'}`);}
function showPartnerForm(){openModal(`<div class="kicker">CAMPUS & COMPANY PARTNERSHIP</div><h2 id="modalTitle">Mari bangun kolaborasi.</h2><p>Isi informasi awal minat kerja sama. Data ini tersimpan lokal sebagai simulasi.</p><form id="partnerForm"><label class="field"><span>Nama institusi/perusahaan</span><input name="organization" required></label><label class="field"><span>Nama narahubung</span><input name="contact" required></label><label class="field"><span>Email</span><input name="email" type="email" required></label><label class="field"><span>Jenis kerja sama</span><select name="kind"><option>Perguruan tinggi</option><option>Perusahaan/rekrutmen</option><option>Pelatihan</option></select></label><button class="button button-dark submit-button">Kirim minat kerja sama</button></form>`);}
$('#jobGrid').addEventListener('click',event=>{const save=event.target.closest('[data-save]'),detail=event.target.closest('[data-detail]');if(save){const id=Number(save.dataset.save);let ids=readStore(STORAGE.saved);ids=ids.includes(id)?ids.filter(item=>item!==id):[...ids,id];localStorage.setItem(STORAGE.saved,JSON.stringify(ids));updateSavedCount();renderJobs();showToast(ids.includes(id)?'Peluang disimpan.':'Peluang dihapus dari simpanan.');}if(detail)showJobDetail(detail.dataset.detail);});
document.addEventListener('click',event=>{const guide=event.target.closest('[data-guide]'),apply=event.target.closest('[data-apply]'),detail=event.target.closest('[data-detail]');if(guide)showGuide(guide.dataset.guide);else if(apply)showApplicationForm(apply.dataset.apply);else if(detail&&!detail.closest('#jobGrid'))showJobDetail(detail.dataset.detail);});
$('#searchInput').addEventListener('input',()=>{showAll=true;renderJobs();});$('#categoryFilter').addEventListener('change',()=>{showAll=true;renderJobs();});$('#typeFilter').addEventListener('change',()=>{showAll=true;renderJobs();});
$('#resetFilters').addEventListener('click',()=>{$('#searchInput').value='';$('#categoryFilter').value='';$('#typeFilter').value='';showAll=false;renderJobs();});$('#showAllButton').addEventListener('click',()=>{showAll=true;renderJobs();});
$('#savedButton').addEventListener('click',showSavedJobs);$('#profileButton').addEventListener('click',showProfileForm);$('#partnerButton').addEventListener('click',showPartnerForm);$('#modalClose').addEventListener('click',closeModal);$('#modalBackdrop').addEventListener('click',event=>{if(event.target.id==='modalBackdrop')closeModal();});document.addEventListener('keydown',event=>{if(event.key==='Escape')closeModal();});
$('#modalContent').addEventListener('click',event=>{if(event.target.id==='finishGuide')closeModal();});
$('#modalContent').addEventListener('submit',event=>{event.preventDefault();const form=event.target,values=Object.fromEntries(new FormData(form).entries());if(form.id==='applicationForm'){const job=jobs.find(item=>item.id===Number(form.dataset.job));const list=readStore(STORAGE.applications);list.push({...values,role:job.role,createdAt:new Date().toISOString()});localStorage.setItem(STORAGE.applications,JSON.stringify(list));closeModal();showToast('Lamaran simulasi tersimpan di browser.');}else if(form.id==='profileForm'){localStorage.setItem(STORAGE.profile,JSON.stringify(values));closeModal();showToast('Profil demo berhasil disimpan.');}else if(form.id==='partnerForm'){const list=readStore(STORAGE.partners);list.push(values);localStorage.setItem(STORAGE.partners,JSON.stringify(list));closeModal();showToast('Minat kerja sama tersimpan lokal.');}});
$('#menuToggle').addEventListener('click',()=>$('#menuToggle').setAttribute('aria-expanded',$('#nav').classList.toggle('open')));$('#nav').addEventListener('click',event=>{if(event.target.closest('a')){$('#nav').classList.remove('open');$('#menuToggle').setAttribute('aria-expanded','false');}});
updateSavedCount();renderJobs();

// ===== Animasi tambahan =====
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Name tag: ayunan seperti benda sungguhan (pegas + redaman)
(() => {
  const badge = $('.badge-swing');
  if (!badge) return;
  const STIFFNESS = 22;  // makin besar, ayunan makin cepat
  const DAMPING = 2.2;   // makin besar, makin cepat berhenti
  const MAX = 28;        // batas sudut (derajat)
  let angle = 0, speed = 0, target = 0, dragging = false, grabOffset = 0;
  let frame = null, last = 0, lastX = null;
  const clamp = (v, limit) => Math.max(-limit, Math.min(limit, v));

  function tick(now) {
    const dt = Math.min((now - last) / 1000, 0.032);
    last = now;
    // saat ditarik, name tag mengikuti jari dengan lembut
    const k = dragging ? 140 : STIFFNESS, c = dragging ? 20 : DAMPING;
    speed += (-k * (angle - target) - c * speed) * dt;
    angle += speed * dt;
    const twist = clamp(speed * 0.25, 14); // sedikit berputar 3D
    badge.style.transform = `perspective(900px) rotate(${angle}deg) rotateY(${twist}deg)`;
    if (!dragging && Math.abs(angle) < 0.02 && Math.abs(speed) < 0.05) {
      badge.style.transform = '';
      angle = speed = 0;
      frame = null;
      return;
    }
    frame = requestAnimationFrame(tick);
  }
  function wake() {
    if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); }
  }
  // sudut pointer terhadap titik gantung (atas tengah)
  function pointerAngle(e) {
    const box = badge.parentElement.getBoundingClientRect();
    const dx = e.clientX - (box.left + box.width / 2);
    const dy = Math.max(e.clientY - box.top, 80);
    return -Math.atan2(dx, dy) * 180 / Math.PI;
  }
  badge.addEventListener('pointerdown', e => {
    if (reduceMotion.matches) return;
    dragging = true;
    grabOffset = angle - pointerAngle(e);
    target = angle;
    badge.setPointerCapture(e.pointerId);
    badge.classList.add('dragging');
    wake();
  });
  badge.addEventListener('pointermove', e => {
    if (reduceMotion.matches) return;
    if (dragging) target = clamp(pointerAngle(e) + grabOffset, MAX);
    else if (e.pointerType === 'mouse' && lastX !== null) {
      // hanya disentuh mouse: dorong searah gerakan
      speed = clamp(speed - (e.clientX - lastX) * 0.6, 60);
      wake();
    }
    lastX = e.clientX;
  });
  function release() {
    if (!dragging) return;
    dragging = false;
    target = 0;
    badge.classList.remove('dragging');
  }
  badge.addEventListener('pointerup', release);
  badge.addEventListener('pointercancel', release);
  badge.addEventListener('lostpointercapture', release);
  badge.addEventListener('pointerleave', () => { lastX = null; });

  // ayunan pembuka, mulai setelah layar intro terangkat
  if (!reduceMotion.matches) setTimeout(() => { angle = 9; wake(); }, 1900);
})();

// Scroll halus dan pelan untuk semua link menu (#...)
(() => {
  let frame = null;
  const stop = () => { cancelAnimationFrame(frame); frame = null; };
  // pengguna scroll sendiri: hentikan animasi
  ['wheel', 'touchstart', 'mousedown', 'keydown'].forEach(type =>
    window.addEventListener(type, stop, { passive: true }));
  const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const hash = link.getAttribute('href');
    const section = hash.length > 1 && document.getElementById(hash.slice(1));
    if (!section) return;
    event.preventDefault();
    stop();
    history.pushState(null, '', hash);

    const start = window.scrollY;
    const header = $('.header').offsetHeight + 24; // pill melayang, beri jarak
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const end = hash === '#home' ? 0 :
      Math.max(0, Math.min(max, section.getBoundingClientRect().top + start - header));
    if (reduceMotion.matches) { window.scrollTo(0, end); return; }

    // lama animasi: 0,9 sampai 1,8 detik, tergantung jarak
    const duration = Math.min(1800, 900 + Math.abs(end - start) * 0.35);
    const began = performance.now();
    const step = now => {
      const t = Math.min((now - began) / duration, 1);
      window.scrollTo(0, start + (end - start) * ease(t));
      frame = t < 1 ? requestAnimationFrame(step) : null;
    };
    frame = requestAnimationFrame(step);
  });
})();

// ===== Kartu nama milik pengguna + cek kesiapan =====
(() => {
  const CHECK_KEY = 'sp_checklist';
  const boxes = [...document.querySelectorAll('#checkList input')];

  function showScore(done) {
    const score = Math.round(done.length / boxes.length * 100) + '%';
    $('#checkScore').textContent = score;
    if (!readStore(STORAGE.profile).name) return; // tamu: kartu tetap tanda tanya
    $('#cardPercent').textContent = score;
    $('#cardBar').style.width = score;
  }

  function showProfile(profile) {
    if (!profile || !profile.name) return;
    const name = profile.name.trim();
    if (!name) return;
    const matches = jobs.filter(job => job.field === profile.interest);
    // textContent: isi dari pengguna tidak dibaca sebagai HTML
    $('#cardTitle').textContent = 'Kartu Siap Kerja';
    $('#cardName').textContent = name;
    $('#cardInitial').textContent = name.split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase();
    $('#cardInfo').textContent = `${profile.status}, minat ${profile.interest}`;
    $('#cardJob').textContent = matches[0] ? matches[0].role : 'Belum ada lowongan';
    $('#cardMatch').textContent = '';
    $('#cardSkills').innerHTML = '<span>Keahlian belum dinilai</span>';
    $('#cardSticker').textContent = `${matches.length} lowongan di bidang ${profile.interest}`;
    $('#cardEdit').textContent = 'Ubah profil';
    showScore(boxes.filter(box => box.checked));
  }

  const saved = readStore(CHECK_KEY);
  boxes.forEach(box => { box.checked = saved.includes(box.value); });
  if (saved.length) showScore(saved);
  showProfile(readStore(STORAGE.profile));

  $('#checkList').addEventListener('change', () => {
    const done = boxes.filter(box => box.checked).map(box => box.value);
    localStorage.setItem(CHECK_KEY, JSON.stringify(done));
    showScore(done);
  });
  $('#cardEdit').addEventListener('click', showProfileForm);
  // tombol ada di dalam name tag, jangan dianggap menarik kartu
  $('#cardEdit').addEventListener('pointerdown', event => event.stopPropagation());
  $('#modalContent').addEventListener('submit', event => {
    if (event.target.id === 'profileForm') showProfile(Object.fromEntries(new FormData(event.target)));
  });
})();

// ===== Paket Pro (simulasi, tanpa pembayaran sungguhan) =====
(() => {
  const PLAN_KEY = 'sp_demo_plan', SKILL_KEY = 'sp_skills', ANSWER_KEY = 'sp_interview';
  const PLANS = {
    maju: { name: 'AYO MAJU', price: 'Rp50.000', tools: ['assess', 'interview'] },
    emas: { name: 'INDONESIA EMAS', price: 'Rp95.000', tools: ['assess', 'interview', 'match'] }
  };
  const SKILLS = {
    komunikasi: 'Komunikasi', excel: 'Excel', kerjasama: 'Kerja sama', pemasaran: 'Pemasaran digital',
    web: 'Dasar web', administrasi: 'Administrasi', analisis: 'Analisis bisnis', inggris: 'Bahasa Inggris'
  };
  // keterampilan yang dibutuhkan tiap lowongan (berdasarkan id)
  const NEEDS = {
    1: ['pemasaran', 'komunikasi', 'kerjasama'], 2: ['excel', 'administrasi'],
    3: ['analisis', 'komunikasi', 'kerjasama'], 4: ['web', 'administrasi'],
    5: ['komunikasi', 'inggris', 'administrasi'], 6: ['excel', 'komunikasi', 'administrasi']
  };
  const QUESTIONS = ['Ceritakan tentang diri kamu.', 'Apa kekuatanmu yang relevan dengan posisi ini?', 'Ceritakan tantangan yang pernah kamu hadapi.'];
  const LEVELS = ['Belum bisa', 'Dasar', 'Cukup mahir', 'Mahir'];

  const signedIn = () => Boolean(readStore(STORAGE.profile).name);
  const activePlan = () => signedIn() ? PLANS[readStore(PLAN_KEY)] : undefined;
  // belum punya akun: buka pendaftaran, ingat paket yang dipilih
  function askSignup(planKey) {
    showProfileForm();
    if (planKey) $('#profileForm').dataset.after = planKey;
    showToast(planKey ? 'Daftar akun dulu untuk membeli paket.' : 'Daftar atau masuk dulu untuk membuka Ruang Pro.');
  }
  const hasSkills = () => Object.keys(readStore(SKILL_KEY)).length > 0;
  const topSkills = () => Object.entries(readStore(SKILL_KEY)).sort((a, b) => b[1] - a[1]).slice(0, 3);
  const percent = level => Math.round((level - 1) / 3 * 100);
  function ranking() {
    const skills = readStore(SKILL_KEY);
    return jobs.map(job => {
      const needs = NEEDS[job.id];
      const score = Math.round(needs.reduce((sum, key) => sum + percent(skills[key] || 1), 0) / needs.length);
      return { job, score, needs };
    }).sort((a, b) => b.score - a.score);
  }

  function render() {
    const plan = activePlan();
    $('#planStatus').textContent = plan ? `Paket aktif: ${plan.name}` : signedIn() ? 'Belum ada paket aktif. Fitur di bawah masih terkunci.' : 'Daftar atau masuk dulu, lalu pilih paket untuk membuka fitur.';
    $('#cancelPlan').classList.toggle('hidden', !plan);
    document.querySelectorAll('.tool').forEach(tool => {
      const open = Boolean(plan && plan.tools.includes(tool.dataset.tool));
      tool.classList.toggle('locked', !open);
      tool.querySelector('em').textContent = open ? 'Buka' :
        tool.dataset.tool === 'match' ? '🔒 Khusus INDONESIA EMAS' : '🔒 Perlu paket';
    });
    document.querySelectorAll('[data-buy]').forEach(button => {
      const key = button.dataset.buy, active = plan === PLANS[key];
      // paket Emas sudah mencakup Ayo Maju
      const included = key === 'maju' && plan === PLANS.emas;
      button.disabled = active || included;
      button.textContent = active ? 'Paket aktif ✓' : included ? 'Sudah termasuk' : `Pilih ${PLANS[key].name}`;
    });
    renderCard();
  }

  // name tag ikut menampilkan hasil fitur Pro
  function renderCard() {
    const plan = activePlan();
    $('#cardStatus').textContent = plan ? `Pro ${plan.name}` : signedIn() ? 'Terbuka untuk peluang' : 'Belum masuk';
    if (!plan || !hasSkills()) return;
    $('#cardSkills').innerHTML = topSkills().map(([key]) => `<span>${SKILLS[key]}</span>`).join('');
    if (plan.tools.includes('match')) {
      const best = ranking()[0];
      $('#cardJob').textContent = best.job.role;
      $('#cardMatch').innerHTML = `${best.score}%<small>cocok</small>`;
    }
  }

  function showOrder(key) {
    const plan = PLANS[key];
    openModal(`<div class="kicker">SIMULASI PEMESANAN</div><h2 id="modalTitle">Paket ${plan.name}</h2><p>Total: <b>${plan.price}</b>. Tidak ada uang yang ditagih, jangan masukkan data rekening atau kartu.</p><form id="orderForm" data-plan="${key}"><label class="field"><span>Nama lengkap</span><input name="name" required maxlength="70"></label><label class="field"><span>Email</span><input name="email" type="email" required></label><label class="field"><span>Metode pembayaran (contoh)</span><select name="method"><option>QRIS</option><option>Transfer bank</option><option>Dompet digital</option></select></label><button class="button button-dark submit-button">Aktifkan paket (simulasi)</button></form>`);
    const profile = readStore(STORAGE.profile);
    $('#orderForm [name=name]').value = profile.name;
    $('#orderForm [name=email]').value = profile.email;
  }

  const tools = {
    assess() {
      const skills = readStore(SKILL_KEY);
      const rows = Object.entries(SKILLS).map(([key, label]) => `<label class="field"><span>${label}</span><select name="${key}" required><option value="">Pilih tingkatmu</option>${LEVELS.map((level, i) => `<option value="${i + 1}" ${skills[key] === i + 1 ? 'selected' : ''}>${level}</option>`).join('')}</select></label>`).join('');
      openModal(`<div class="kicker">SKILL ASSESSMENT</div><h2 id="modalTitle">Seberapa mahir kamu?</h2><p>Jawab jujur. Ini penilaian mandiri, bukan tes resmi.</p><form id="assessForm">${rows}<button class="button button-dark submit-button">Lihat hasil</button></form>`);
    },
    interview() {
      openModal(`<div class="kicker">CAREER PREPARATION</div><h2 id="modalTitle">Latihan interview</h2><p>Pakai pola STAR: situasi, tugas, tindakan, hasil.</p><form id="interviewForm">${QUESTIONS.map((q, i) => `<label class="field"><span>${q}</span><textarea name="q${i}" maxlength="800"></textarea></label>`).join('')}<button class="button button-dark submit-button">Simpan jawaban</button></form>`);
      const answers = readStore(ANSWER_KEY);
      QUESTIONS.forEach((q, i) => { $(`#interviewForm [name=q${i}]`).value = answers[`q${i}`] || ''; });
    },
    match() {
      if (!hasSkills()) {
        tools.assess();
        showToast('Isi penilaian keterampilan dulu.');
        return;
      }
      openModal(`<div class="kicker">SKILL-TO-JOB MATCHING</div><h2 id="modalTitle">Lowongan yang paling sesuai</h2><p>Skor dihitung dari tingkat keterampilan yang dibutuhkan tiap posisi.</p>${ranking().map(({ job, score, needs }) => `<div class="match-item"><div><b>${job.role}</b><small>${job.company}. Butuh: ${needs.map(key => SKILLS[key]).join(', ')}</small></div><strong>${score}%</strong><div class="meter"><i style="width:${score}%"></i></div><button class="detail-button" data-detail="${job.id}">Lihat detail</button></div>`).join('')}`);
    }
  };

  document.addEventListener('click', event => {
    const buy = event.target.closest('[data-buy]'), tool = event.target.closest('[data-tool]');
    if (buy) signedIn() ? showOrder(buy.dataset.buy) : askSignup(buy.dataset.buy);
    if (tool && !signedIn()) askSignup();
    else if (tool) {
      const plan = activePlan();
      if (plan && plan.tools.includes(tool.dataset.tool)) tools[tool.dataset.tool]();
      else {
        showToast(tool.dataset.tool === 'match' ? 'Fitur ini ada di Paket INDONESIA EMAS.' : 'Aktifkan paket dulu untuk membuka fitur ini.');
        $('.plan-grid').scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  });

  $('#modalContent').addEventListener('submit', event => {
    const form = event.target;
    const values = Object.fromEntries(new FormData(form));
    if (form.id === 'orderForm') {
      localStorage.setItem(PLAN_KEY, JSON.stringify(form.dataset.plan));
      closeModal(); render();
      showToast(`Paket ${PLANS[form.dataset.plan].name} aktif (simulasi).`);
    } else if (form.id === 'assessForm') {
      const skills = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, Number(value)]));
      localStorage.setItem(SKILL_KEY, JSON.stringify(skills));
      renderCard();
      openModal(`<div class="kicker">HASIL PENILAIAN</div><h2 id="modalTitle">Kekuatan utamamu</h2>${topSkills().map(([key, level]) => `<div class="match-item"><div><b>${SKILLS[key]}</b></div><strong>${LEVELS[level - 1]}</strong><div class="meter"><i style="width:${percent(level)}%"></i></div></div>`).join('')}<p>Tiga keterampilan ini sekarang tampil di kartu namamu.</p>`);
    } else if (form.id === 'interviewForm') {
      localStorage.setItem(ANSWER_KEY, JSON.stringify(values));
      closeModal(); showToast('Jawaban latihan disimpan.');
    } else if (form.id === 'profileForm') render();
  });

  $('#cancelPlan').addEventListener('click', () => {
    localStorage.removeItem(PLAN_KEY);
    location.reload();
  });
  render();
})();

// ===== Latar 2D: garis terasering yang mengalir di seluruh beranda =====
(() => {
  const canvas = $('#globe'), hero = $('.hero');
  const ctx = canvas.getContext('2d');
  const LINES = 16;      // jumlah garis
  const SPEED = 0.00016; // kecepatan gerak
  let width = 0, height = 0, time = 40, last = 0, frame = null, visible = true;
  let mouseX = -999, mouseY = -999, softX = -999, softY = -999, force = 0, aim = 0;

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = hero.offsetWidth; height = hero.offsetHeight;
    canvas.width = width * ratio; canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw();
  }
  // gabungan beberapa gelombang dengan irama berbeda, supaya polanya tidak terlihat berulang
  function lineY(x, i) {
    const u = x / 1000, base = height * (-0.05 + 1.15 * i / (LINES - 1));
    let y = base
      + Math.sin(u * 3.1 + time * 1.00 + i * 0.37) * 34
      + Math.sin(u * 5.7 - time * 0.618 + i * 0.71) * 17
      + Math.sin(u * 1.3 + time * 0.414 - i * 0.23) * 46;
    // garis melengkung lembut di sekitar mouse
    const dx = x - softX, dy = y - softY;
    y += force * Math.exp(-(dx * dx) / 26000 - (dy * dy) / 12000) * (dy < 0 ? -30 : 30);
    return y;
  }
  function draw() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < LINES; i++) {
      const points = [];
      for (let x = -20; x <= width + 20; x += 14) points.push([x, lineY(x, i)]);
      const trace = () => {
        ctx.beginPath();
        points.forEach(([x, y], n) => n ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
      };
      // setiap beberapa garis diberi bidang tipis, seperti petak terasering
      if (i % 4 === 2) {
        trace();
        ctx.lineTo(width + 20, height + 20); ctx.lineTo(-20, height + 20);
        ctx.fillStyle = 'rgba(3, 32, 24, 0.17)';
        ctx.fill();
      }
      trace();
      const gold = i % 5 === 3;
      ctx.strokeStyle = gold ? 'rgba(255, 201, 90, 0.42)' : 'rgba(201, 232, 190, 0.18)';
      ctx.lineWidth = gold ? 1.6 : 1;
      ctx.stroke();
    }
  }
  function loop(now) {
    const dt = Math.min(now - last, 40); last = now;
    time += dt * SPEED;
    softX += (mouseX - softX) * 0.06; softY += (mouseY - softY) * 0.06;
    force += (aim - force) * 0.04;
    draw();
    frame = requestAnimationFrame(loop);
  }
  // berhenti saat tidak terlihat atau animasi dimatikan
  function toggle() {
    const run = visible && !reduceMotion.matches;
    if (run && !frame) { last = performance.now(); frame = requestAnimationFrame(loop); }
    if (!run) { cancelAnimationFrame(frame); frame = null; }
  }
  hero.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const box = hero.getBoundingClientRect();
    mouseX = e.clientX - box.left; mouseY = e.clientY - box.top;
    if (!aim) { softX = mouseX; softY = mouseY; }
    aim = 1;
  });
  hero.addEventListener('pointerleave', () => { aim = 0; });
  new ResizeObserver(resize).observe(hero);
  new IntersectionObserver(entries => { visible = entries[0].isIntersecting; toggle(); }).observe(hero);
  reduceMotion.addEventListener('change', toggle);
})();

// ===== Layar intro: klik untuk melewati =====
(() => {
  const intro = $('#intro');
  const remove = () => intro.remove();
  intro.addEventListener('click', remove);
  intro.addEventListener('animationend', event => { if (event.animationName === 'intro-out') remove(); });
})();

// ===== Efek halus: garis progres, muncul saat scroll, dan kartu miring 3D =====
(() => {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  $('.header').appendChild(bar);
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    $('.header').classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', update, { passive: true });
  update();

  if (reduceMotion.matches) return;

  // bagian muncul pelan satu kali ketika pertama terlihat
  const items = document.querySelectorAll('.section-heading, .filters, .job-grid, .learning-intro, .guide-card, .plan, .pro-space, .steps-grid article, .partner-inner');
  const observer = new IntersectionObserver(entries => {
    entries.filter(entry => entry.isIntersecting).forEach((entry, i) => {
      const item = entry.target;
      observer.unobserve(item);
      item.style.transitionDelay = `${i * 0.12}s`;
      item.classList.add('shown');
      // setelah selesai, kembalikan animasi asli elemen (hover, dll)
      setTimeout(() => { item.classList.remove('reveal', 'shown'); item.style.transitionDelay = ''; }, 1100 + i * 120);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach(item => { item.classList.add('reveal'); observer.observe(item); });

  // kartu miring mengikuti mouse, dengan kilau lembut
  const CARDS = '.job-card, .guide-card, .plan, .tool';
  document.addEventListener('pointermove', event => {
    const card = event.target.closest(CARDS);
    if (!card || event.pointerType !== 'mouse') return;
    const box = card.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width, y = (event.clientY - box.top) / box.height;
    card.style.setProperty('--ry', `${(x - 0.5) * 7}deg`);
    card.style.setProperty('--rx', `${(0.5 - y) * 7}deg`);
    card.style.setProperty('--mx', `${x * 100}%`);
    card.style.setProperty('--my', `${y * 100}%`);
  });
  document.addEventListener('pointerout', event => {
    const card = event.target.closest(CARDS);
    if (card && !card.contains(event.relatedTarget)) ['--rx', '--ry', '--mx', '--my'].forEach(name => card.style.removeProperty(name));
  });
})();

// ===== Sentuhan akhir =====
(() => {
  // 1. Pita lowongan berjalan (klik untuk melihat detail)
  const items = hidden => jobs.map(job => `<button type="button" data-detail="${job.id}" ${hidden ? 'tabindex="-1" aria-hidden="true"' : ''}><b>${job.role}</b> di ${job.company}</button><i aria-hidden="true">✦</i>`).join('');
  // daftar ditulis dua kali supaya putarannya tidak terputus
  $('#ribbonTrack').innerHTML = `<div>${items(false)}</div><div>${items(true)}</div>`;

  // 2. Menu navbar menandai bagian yang sedang dilihat
  const links = [...document.querySelectorAll('nav a')];
  const toTop = $('#toTop');
  function onScroll() {
    let current = links[0];
    links.forEach(link => {
      const section = $(link.getAttribute('href'));
      if (section.getBoundingClientRect().top <= window.innerHeight * 0.4) current = link;
    });
    links.forEach(link => link.classList.toggle('active', link === current));
    toTop.classList.toggle('show', window.scrollY > 700);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  // 3. Tombol kembali ke atas (memakai scroll halus yang sama)
  toTop.addEventListener('click', () => $('nav a[href="#home"]').click());

  // 4. Garis antar langkah tergambar saat terlihat
  const steps = $('.steps-grid');
  new IntersectionObserver((entries, observer) => {
    if (entries[0].isIntersecting) { steps.classList.add('drawn'); observer.disconnect(); }
  }, { threshold: 0.4 }).observe(steps);

  // 5. Konfeti saat paket aktif atau lamaran terkirim
  function confetti() {
    if (reduceMotion.matches) return;
    const colors = ['#ffc13d', '#ff7a59', '#8ec9f5', '#c9e86b', '#c4b5fd'];
    for (let i = 0; i < 90; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti';
      piece.style.background = colors[i % colors.length];
      document.body.appendChild(piece);
      const x = (Math.random() - 0.5) * window.innerWidth * 0.9;
      const up = -(120 + Math.random() * 280), turn = Math.random() * 720 - 360;
      piece.animate([
        { transform: 'translate(0,0) rotate(0)', opacity: 1 },
        { transform: `translate(${x * 0.6}px, ${up}px) rotate(${turn}deg)`, opacity: 1, offset: 0.35 },
        { transform: `translate(${x}px, ${window.innerHeight * 0.45}px) rotate(${turn * 2}deg)`, opacity: 0 }
      ], { duration: 1600 + Math.random() * 900, easing: 'cubic-bezier(.2,.6,.4,1)' }).onfinish = () => piece.remove();
    }
  }
  window.launchConfetti = confetti;
  $('#modalContent').addEventListener('submit', event => {
    if (['orderForm', 'applicationForm'].includes(event.target.id)) confetti();
  });
})();

// ===== Foto profil, animasi kotak daftar, dan ucapan selamat datang =====
(() => {
  // foto dipotong persegi dan diperkecil supaya muat disimpan di browser
  function shrink(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file), image = new Image();
      image.onload = () => {
        const size = 320, side = Math.min(image.width, image.height);
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = size;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, size, size);
        ctx.drawImage(image, (image.width - side) / 2, (image.height - side) / 2, side, side, 0, 0, size, size);
        URL.revokeObjectURL(url);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      image.onerror = () => { URL.revokeObjectURL(url); reject(new Error('bukan gambar')); };
      image.src = url;
    });
  }
  $('#modalContent').addEventListener('change', async event => {
    if (event.target.id !== 'photoInput' || !event.target.files[0]) return;
    try {
      const data = await shrink(event.target.files[0]);
      $('#photoData').value = data;
      showPhotoPreview(data);
    } catch {
      showToast('File itu tidak bisa dibaca. Pilih foto JPG atau PNG.');
    }
  });
  $('#modalContent').addEventListener('click', event => {
    if (event.target.id === 'photoRemove') {
      $('#photoData').value = '';
      $('#photoInput').value = '';
      showPhotoPreview('');
    }
  });

  const initials = name => name.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase();
  function paintAvatar(element, profile) {
    const has = String(profile.photo || '').startsWith('data:image/');
    element.style.backgroundImage = has ? `url("${profile.photo}")` : '';
    element.textContent = has ? '' : initials(profile.name);
  }

  // tampilkan foto di name tag dan di tombol navbar
  function applyUser() {
    const profile = readStore(STORAGE.profile);
    if (!profile.name || !profile.name.trim()) return;
    paintAvatar($('#cardInitial'), profile);
    const button = $('#profileButton');
    const avatar = document.createElement('span'), label = document.createElement('span');
    avatar.className = 'nav-avatar';
    paintAvatar(avatar, profile);
    label.textContent = `Hai, ${profile.name.trim().split(/\s+/)[0].slice(0, 12)}`;
    button.classList.add('signed-in');
    button.replaceChildren(avatar, label);
  }

  function welcome(profile, buy) {
    const layer = document.createElement('div');
    layer.className = 'welcome';
    layer.setAttribute('role', 'status');
    layer.innerHTML = '<div class="welcome-box"><div class="welcome-photo"><span></span></div><p>Selamat datang,</p><h2></h2><small>Profilmu sudah jadi. Langkah kariermu dimulai dari sini.</small><button type="button" class="button button-gold">Lihat kartu namaku</button></div>';
    paintAvatar(layer.querySelector('.welcome-photo span'), profile);
    if (buy) layer.querySelector('button').textContent = buy.startsWith('apply:') ? 'Lanjut melamar' : buy.startsWith('guide:') ? 'Buka panduan' : 'Lanjut ke pembayaran';
    layer.querySelector('h2').textContent = profile.name.trim(); // aman dari HTML
    document.body.appendChild(layer);
    layer.querySelector('button').focus();
    if (window.launchConfetti) window.launchConfetti();
    let timer;
    const close = () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
      layer.classList.add('leaving');
      setTimeout(() => {
        layer.remove();
        if (buy && buy.startsWith('apply:')) showApplicationForm(buy.slice(6));
        else if (buy && buy.startsWith('guide:')) showGuide(buy.slice(6));
        else if (buy) $(`[data-buy="${buy}"]`).click();
      }, 400);
    };
    const onKey = event => { if (event.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    layer.addEventListener('click', event => {
      close();
      if (!buy && event.target.closest('button')) $('nav a[href="#home"]').click();
    });
    timer = setTimeout(close, 6000);
  }

  $('#modalContent').addEventListener('submit', event => {
    if (event.target.id !== 'profileForm') return;
    applyUser();
    if (event.target.dataset.new === 'true') welcome(readStore(STORAGE.profile), event.target.dataset.after);
  });

  // kotak daftar "terbang" keluar dari tombol yang diklik
  document.addEventListener('click', event => {
    const source = event.target.closest('#profileButton, #cardEdit');
    if (!source) return;
    const box = source.getBoundingClientRect(), modal = $('.modal');
    modal.style.setProperty('--fx', `${box.left + box.width / 2 - window.innerWidth / 2}px`);
    modal.style.setProperty('--fy', `${box.top + box.height / 2 - window.innerHeight / 2}px`);
  }, true);

  applyUser();
})();

// ===== Akun: menu, masuk, keluar, hapus (demo, tanpa server) =====
(() => {
  const ACCOUNTS = 'sp_accounts';
  // data yang menjadi milik satu akun
  const KEYS = [STORAGE.profile, STORAGE.saved, STORAGE.applications, 'sp_demo_plan', 'sp_skills', 'sp_interview', 'sp_checklist'];
  const clean = email => String(email || '').trim().toLowerCase();
  const accounts = () => { const all = readStore(ACCOUNTS); return Array.isArray(all) ? {} : all; };
  const signedIn = () => Boolean(readStore(STORAGE.profile).name);

  function restart(message) {
    sessionStorage.setItem('sp_message', message);
    location.reload();
  }
  const clearData = () => KEYS.forEach(key => localStorage.removeItem(key));

  function logout() {
    const all = accounts();
    all[clean(readStore(STORAGE.profile).email)] = Object.fromEntries(KEYS.map(key => [key, localStorage.getItem(key)]));
    localStorage.setItem(ACCOUNTS, JSON.stringify(all));
    clearData();
    restart('Kamu sudah keluar. Sampai jumpa!');
  }

  // tanya dulu sebelum keluar
  function askLogout() {
    openModal(`<div class="kicker">KELUAR AKUN</div><h2 id="modalTitle">Yakin mau log out dari akun ini?</h2><p>Datamu tetap tersimpan. Kamu bisa masuk lagi dengan email yang sama.</p><div class="confirm-actions"><button type="button" class="button button-outline" id="logoutNo">Tidak</button><button type="button" class="button button-dark" id="logoutYes">Iya</button></div>`);
    $('#logoutNo').focus();
  }

  function showLogin() {
    openModal(`<div class="kicker">MASUK AKUN</div><h2 id="modalTitle">Selamat datang kembali.</h2><p>Masukkan email yang dipakai saat daftar. Ini login demo tanpa kata sandi.</p><form id="loginForm"><label class="field"><span>Email</span><input name="email" type="email" required></label><button class="button button-dark submit-button">Masuk</button></form><button type="button" class="switch-button" id="toSignup">Belum punya akun? Daftar</button>`);
  }

  // menu akun di navbar
  const menu = document.createElement('div');
  menu.className = 'user-menu hidden';
  menu.id = 'userMenu';
  menu.innerHTML = '<div class="user-info"><b></b><small></small></div><button type="button" data-menu="edit">Edit profil</button><button type="button" data-menu="applications">Lamaran saya</button><button type="button" data-menu="card">Lihat kartu namaku</button><button type="button" data-menu="logout">Keluar (log out)</button>';
  $('.header-actions').appendChild(menu);
  const hideMenu = () => menu.classList.add('hidden');

  window.addEventListener('click', event => {
    if (event.target.closest('#profileButton') && signedIn()) {
      event.stopPropagation(); // tampilkan menu, bukan langsung formulir
      const profile = readStore(STORAGE.profile);
      menu.querySelector('b').textContent = profile.name;
      menu.querySelector('small').textContent = profile.email;
      menu.classList.toggle('hidden');
      return;
    }
    const item = event.target.closest('[data-menu]');
    if (!event.target.closest('#userMenu')) hideMenu();
    if (!item) return;
    hideMenu();
    if (item.dataset.menu === 'edit') showProfileForm();
    if (item.dataset.menu === 'applications') window.showApplications();
    if (item.dataset.menu === 'card') $('nav a[href="#home"]').click();
    if (item.dataset.menu === 'logout') askLogout();
  }, true);
  window.addEventListener('keydown', event => { if (event.key === 'Escape') hideMenu(); });

  $('#modalContent').addEventListener('click', event => {
    if (event.target.id === 'toLogin') showLogin();
    if (event.target.id === 'toSignup') showProfileForm();
    if (event.target.id === 'logoutButton') askLogout();
    if (event.target.id === 'logoutYes') logout();
    if (event.target.id === 'logoutNo') closeModal();
    if (event.target.id === 'deleteAccount' && confirm('Hapus akun beserta paket dan datanya di browser ini?')) {
      window.deleteFiles().finally(() => { clearData(); restart('Akun sudah dihapus.'); });
    }
  });

  // dijalankan lebih dulu dari penyimpanan profil (fase capture)
  window.addEventListener('submit', event => {
    const form = event.target;
    if (form.id !== 'loginForm' && !(form.id === 'profileForm' && form.dataset.new === 'true')) return;
    const email = clean(new FormData(form).get('email'));
    const account = accounts()[email];
    if (form.id === 'profileForm') {
      if (!account) return;
      event.preventDefault();
      event.stopPropagation();
      showToast('Email ini sudah terdaftar. Pilih "Masuk".');
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    if (!account) { showToast('Email belum terdaftar. Silakan daftar dulu.'); return; }
    const all = accounts();
    delete all[email];
    localStorage.setItem(ACCOUNTS, JSON.stringify(all));
    KEYS.forEach(key => account[key] == null ? localStorage.removeItem(key) : localStorage.setItem(key, account[key]));
    restart(`Selamat datang kembali, ${readStore(STORAGE.profile).name}!`);
  }, true);

  // pesan setelah halaman dimuat ulang, tanpa memutar intro lagi
  const message = sessionStorage.getItem('sp_message');
  if (message) {
    sessionStorage.removeItem('sp_message');
    const intro = $('#intro');
    if (intro) intro.remove();
    showToast(message);
  }
})();

// ===== Lamaran: wajib punya akun, unggah CV & portofolio =====
(() => {
  const MAX = 5 * 1024 * 1024;
  const isAllowed = file => file.type.startsWith('image/') || file.type === 'application/pdf';

  window.addEventListener('click', event => {
    const apply = event.target.closest('[data-apply]');
    if (!apply || readStore(STORAGE.profile).name) return;
    event.stopPropagation();
    showProfileForm();
    $('#profileForm').dataset.after = `apply:${apply.dataset.apply}`;
    showToast('Daftar akun dulu untuk mengajukan lamaran.');
  }, true);

  // file disimpan di IndexedDB (localStorage terlalu kecil untuk file)
  function store(mode, action) {
    return new Promise((resolve, reject) => {
      const open = indexedDB.open('sangpekerja', 1);
      open.onupgradeneeded = () => open.result.createObjectStore('files');
      open.onerror = () => reject(open.error);
      open.onsuccess = () => {
        const db = open.result, tx = db.transaction('files', mode);
        const request = action(tx.objectStore('files'));
        tx.oncomplete = () => { db.close(); resolve(request.result); };
        tx.onerror = tx.onabort = () => { db.close(); reject(tx.error); };
      };
    });
  }
  window.deleteFiles = () => Promise.all(readStore(STORAGE.applications).map(item => store('readwrite', files => files.delete(item.createdAt))));

  // pratinjau file yang dipilih
  $('#modalContent').addEventListener('change', event => {
    const input = event.target;
    if (!['cvFile', 'portfolioFile'].includes(input.id)) return;
    const box = input.closest('.upload'), text = box.querySelector('.drop-text'), preview = box.querySelector('.drop-preview');
    let file = input.files[0];
    if (file && (file.size > MAX || !isAllowed(file))) {
      showToast(file.size > MAX ? 'Ukuran file lebih dari 5 MB.' : 'Pakai file foto atau PDF.');
      input.value = '';
      file = null;
    }
    box.classList.toggle('filled', Boolean(file));
    text.textContent = file ? file.name : text.dataset.empty;
    preview.classList.toggle('hidden', !(file && file.type.startsWith('image/')));
    if (file && file.type.startsWith('image/')) preview.src = URL.createObjectURL(file);
  });

  // berjalan setelah data lamaran disimpan oleh kode utama
  $('#modalContent').addEventListener('submit', async event => {
    if (event.target.id !== 'applicationForm') return;
    const list = readStore(STORAGE.applications), last = list[list.length - 1];
    const cv = event.target.querySelector('#cvFile').files[0];
    const portfolio = event.target.querySelector('#portfolioFile').files[0];
    try {
      await store('readwrite', files => files.put({ cv, portfolio }, last.createdAt));
      showToast('Lamaran dan file tersimpan (simulasi).');
    } catch {
      showToast('Lamaran tercatat, tetapi file gagal disimpan di browser ini.');
    }
  });

  window.showApplications = async () => {
    const list = readStore(STORAGE.applications);
    openModal(`<div class="kicker">RIWAYAT</div><h2 id="modalTitle">Lamaran saya</h2><div id="applicationList">${list.length ? '' : '<p>Belum ada lamaran. Pilih lowongan lalu klik "Ajukan lamaran".</p>'}</div>`);
    for (const item of [...list].reverse()) {
      const row = document.createElement('div'), title = document.createElement('b'), date = document.createElement('small');
      row.className = 'application-item';
      title.textContent = item.role;
      date.textContent = `Dikirim ${new Date(item.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}`;
      row.append(title, date);
      $('#applicationList').appendChild(row);
      const saved = await store('readonly', files => files.get(item.createdAt)).catch(() => null);
      [['cv', 'Lihat CV'], ['portfolio', 'Lihat portofolio']].forEach(([key, label]) => {
        if (!saved || !saved[key]) return;
        const link = document.createElement('a');
        link.href = URL.createObjectURL(saved[key]);
        link.target = '_blank';
        link.rel = 'noopener';
        link.textContent = label;
        row.appendChild(link);
      });
    }
  };

  // menu HP: tutup kalau mengetuk di luar menu
  document.addEventListener('click', event => {
    if (event.target.closest('#nav, #menuToggle') || !$('#nav').classList.contains('open')) return;
    $('#nav').classList.remove('open');
    $('#menuToggle').setAttribute('aria-expanded', 'false');
  });
})();

// ===== Jatah melamar: gratis 2, AYO MAJU 5, INDONESIA EMAS semua perusahaan =====
(() => {
  const LIMITS = { maju: 5, emas: Infinity };
  const signedIn = () => Boolean(readStore(STORAGE.profile).name);
  const plan = () => readStore('sp_demo_plan');
  const limit = () => LIMITS[plan()] || 2;
  // lamaran ke lowongan yang sama hanya dihitung sekali
  const applied = () => new Set(readStore(STORAGE.applications).map(item => item.role));
  const planName = () => ({ maju: 'Paket AYO MAJU', emas: 'Paket INDONESIA EMAS' })[plan()] || 'Akun gratis';
  const quotaText = () => limit() === Infinity
    ? `${planName()}: bisa melamar ke semua perusahaan.`
    : `${planName()}: sisa ${Math.max(0, limit() - applied().size)} dari ${limit()} lamaran.`;

  const update = () => { const info = $('#quotaInfo'); if (info) info.textContent = signedIn() ? quotaText() : ''; };

  function showLimit() {
    openModal(`<div class="kicker">JATAH LAMARAN HABIS</div><h2 id="modalTitle">Kamu sudah melamar ke ${applied().size} perusahaan.</h2><p>${planName()} hanya bisa melamar ke ${limit()} perusahaan. Pilih paket untuk melanjutkan.</p>${plan() === 'maju' ? '' : '<button type="button" class="button button-outline submit-button" data-upgrade="maju">AYO MAJU, Rp50.000 (5 perusahaan)</button>'}<button type="button" class="button button-dark submit-button" data-upgrade="emas">INDONESIA EMAS, Rp95.000 (semua)</button>`);
  }

  // mengembalikan true kalau lamaran ke lowongan ini tidak boleh
  function blocked(id) {
    const job = jobs.find(item => item.id === Number(id));
    if (!job) return false;
    if (applied().has(job.role)) { showToast('Kamu sudah melamar ke perusahaan ini.'); return true; }
    if (applied().size >= limit()) { showLimit(); return true; }
    return false;
  }

  window.addEventListener('click', event => {
    const apply = event.target.closest('[data-apply]');
    if (!apply || !signedIn() || !blocked(apply.dataset.apply)) return;
    event.stopPropagation();
  }, true);
  // setelah daftar lalu "Lanjut melamar" juga diperiksa
  const openForm = showApplicationForm;
  showApplicationForm = id => {
    if (blocked(id)) return;
    openForm(id);
    const note = document.createElement('p');
    note.className = 'quota-note';
    note.textContent = quotaText();
    $('#applicationForm').before(note);
  };

  $('#modalContent').addEventListener('click', event => {
    const upgrade = event.target.closest('[data-upgrade]');
    if (upgrade) $(`.plan [data-buy="${upgrade.dataset.upgrade}"]`).click();
  });
  // dijalankan setelah data tersimpan
  $('#modalContent').addEventListener('submit', update);
  update();
})();

// ===== Panduan pengembangan diri hanya untuk yang sudah masuk =====
(() => {
  const signedIn = () => Boolean(readStore(STORAGE.profile).name);
  function update() {
    const open = signedIn();
    document.querySelectorAll('.guide-card button').forEach(button => {
      button.textContent = open ? 'Buka panduan' : '🔒 Masuk untuk membuka';
    });
  }
  window.addEventListener('click', event => {
    const guide = event.target.closest('[data-guide]');
    if (!guide || signedIn()) return;
    event.stopPropagation();
    showProfileForm();
    $('#profileForm').dataset.after = `guide:${guide.dataset.guide}`;
    showToast('Daftar atau masuk dulu untuk membuka panduan.');
  }, true);
  $('#modalContent').addEventListener('submit', update);
  update();
})();

// ===== Name tag tamu: semua data diganti tanda tanya =====
(() => {
  if (readStore(STORAGE.profile).name) return;
  const text = {
    cardTitle: 'Kartu Siap Kerja', cardStatus: 'Belum masuk', cardInitial: '?', cardName: '???',
    cardInfo: 'Daftar untuk mengisi datamu', cardPercent: '?', cardJob: '???', cardMatch: '?',
    cardSticker: 'Daftar untuk lihat posisi yang cocok', cardEdit: 'Daftar untuk isi datamu'
  };
  Object.entries(text).forEach(([id, value]) => { $('#' + id).textContent = value; });
  $('#cardSkills').innerHTML = '<span>?</span><span>?</span><span>?</span>';
  $('#cardBar').style.width = '0';
})();

// Kartu AYO MAJU berwarna perak, tetap jalan walau index.html belum diperbarui
document.querySelector('.plan[data-plan="maju"]')?.classList.add('plan-silver');

// ===== Navbar: pill melayang (laptop) dan bar bawah beranimasi (HP) =====
(() => {
  const header = $('.header'), nav = $('#nav'), brand = $('.header .brand');
  const desktop = window.matchMedia('(min-width: 1001px)');
  const ICON = {
    '#home': '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    '#jobs': '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
    '#belajar': '<path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z"/><path d="M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/>',
    '#paket': '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    '#tentang': '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'
  };
  const SHORT = { '#home': 'Beranda', '#jobs': 'Lowongan', '#belajar': 'Belajar', '#paket': 'Paket', '#tentang': 'Tentang' };

  // ikon dan label pendek dipakai bar bawah di HP, di laptop hanya teks
  nav.querySelectorAll('a').forEach(link => {
    const key = link.getAttribute('href');
    if (!ICON[key] || link.querySelector('svg')) return;
    const text = link.textContent.trim();
    link.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[key]}</svg><span class="full">${text}</span><span class="short">${SHORT[key]}</span>`;
  });

  // penanda bergeser ke menu yang aktif (bar bawah)
  function placeIndicator() {
    const active = nav.querySelector('a.active') || nav.querySelector('a');
    if (!active) return;
    nav.style.setProperty('--ind-x', `${active.offsetLeft}px`);
    nav.style.setProperty('--ind-w', `${active.offsetWidth}px`);
  }
  new MutationObserver(placeIndicator).observe(nav, { attributes: true, attributeFilter: ['class'], subtree: true });
  window.addEventListener('resize', placeIndicator);
  window.addEventListener('load', placeIndicator);
  if (document.fonts) document.fonts.ready.then(placeIndicator);
  placeIndicator();

  // laptop: mengecil jadi logo saat scroll, klik logo untuk membuka lagi
  let expandedAt = 0;
  const collapse = () => { header.classList.remove('expanded'); brand.setAttribute('aria-expanded', 'false'); };
  function onScroll() {
    if (!desktop.matches) { header.classList.remove('mini', 'expanded'); return; }
    const y = window.scrollY;
    if (y > 140) header.classList.add('mini');
    else if (y < 60) { header.classList.remove('mini'); collapse(); }
    if (header.classList.contains('expanded') && Math.abs(y - expandedAt) > 90) collapse();
    brand.setAttribute('aria-label', header.classList.contains('mini') ? 'Buka menu navigasi' : 'SangPekerja beranda');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  desktop.addEventListener('change', onScroll);
  onScroll();

  // sebelum handler scroll halus: logo yang mengecil membuka menu, bukan ke beranda
  window.addEventListener('click', event => {
    if (!desktop.matches) return;
    if (event.target.closest('.header .brand') && header.classList.contains('mini')) {
      event.preventDefault();
      event.stopPropagation();
      if (header.classList.contains('expanded')) collapse();
      else { header.classList.add('expanded'); brand.setAttribute('aria-expanded', 'true'); expandedAt = window.scrollY; }
      return;
    }
    if (header.classList.contains('expanded') && (event.target.closest('nav a') || !event.target.closest('.header'))) collapse();
  }, true);
  window.addEventListener('keydown', event => { if (event.key === 'Escape') collapse(); });
})();
