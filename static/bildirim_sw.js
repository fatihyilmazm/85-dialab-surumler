"use strict";
// 85 Dialab bildirimleri (service worker). Bildirimi açık Dialab sayfası gösterir (static/app.js "Tıklanabilir bildirim");
// bu dosya yalnız tıklamaları karşılar:
//  - bildirimin kendisine tıklayınca ilgili sohbeti seçer (/api/konular "sec") ve Dialab sekmesini öne getirir;
//  - onay bildirimindeki düğme kararı /api/onay'a iletir (kaynak: "bildirim"). Sunucu bu yoldan yalnız çağrı sayısını
//    artırmayan seçimleri (Devam et 1 çağrı, Sınıra indir, Vazgeç) kabul eder; gerisi yalnız sayfadaki onay kutusundan verilir.
// Buradan başka hiçbir yola istek atılmaz: kapı kartları (silme, ücret, anahtar, güvenlik, kurulum, ayar) bildirimden onaylanmaz.
// Model çağrısı, dış ağ ve veri dosyası yok.

const KARARLAR = ["evet", "kis", "hayir"];

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

function gonder(yol, govde) {
  return fetch(yol, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(govde) });
}

function haber(metin) {
  return self.registration.showNotification("85 Dialab", { body: metin, tag: "dialab-onay-sonuc" });
}

async function dugmeyeBasildi(karar, veri) {
  if (!veri.onay || !KARARLAR.includes(karar)) return;
  let durum = 0;
  try {
    durum = (await gonder("/api/onay", { karar, id: veri.onay, kaynak: "bildirim" })).status;
  } catch {
    durum = 0; // Dialab kapanmış ya da yeniden açılıyor
  }
  if (durum === 409) await haber(veri.eski || "Bu onay eskimiş ya da başka yerden verilmiş.");
  else if (durum !== 200) await haber(veri.olmadi || "Onay iletilemedi; Dialab sayfasından ver.");
}

async function govdeyeTiklandi(veri) {
  if (veri.konu && veri.oda) {
    try {
      await gonder("/api/konular", { islem: "sec", konu: veri.konu, oda: veri.oda });
    } catch {
      /* Dialab kapalıysa sayfa açılınca zaten son sohbetle gelir */
    }
  }
  const pencereler = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
  const bizim = pencereler.find((pencere) => pencere.url.startsWith(`${self.location.origin}/`));
  if (bizim) {
    try {
      await bizim.focus();
      return;
    } catch {
      /* odaklanamadıysa yeni sekme açılır */
    }
  }
  await self.clients.openWindow("/");
}

self.addEventListener("notificationclick", (event) => {
  const veri = event.notification.data || {};
  event.notification.close();
  event.waitUntil(event.action ? dugmeyeBasildi(event.action, veri) : govdeyeTiklandi(veri));
});
