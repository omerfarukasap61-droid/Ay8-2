// Sayfa yüklendiğinde çalışacak kodlar
document.addEventListener('DOMContentLoaded', () => {

    // -----------------------------------------------------------------
    // 1. VERİTABANI (25 VAKAYA GÜNCELLENDİ)
    // -----------------------------------------------------------------
    const vakaVeritabani = [
        // İlk 5 vaka (Mevcut)
        {
            id: "NEF-001", ai_siniflandirma: "Nefroloji", ai_guven: 92.5,
            hemogram: { rbc: 3.1, hgb: 9.2, hct: 28.1, mcv: 90.1, mch: 29.7, mchc: 32.8, rdw: 14.5, wbc: 7.5, neu: 4.8, lym: 1.9, mon: 0.5, eos: 0.2, bas: 0.1, plt: 180, mpv: 8.9, pdw: 16.1 },
            biyokimya: { bun: 85, cre: 4.8, egfr: 15, ua: 8.2, na: 138, k: 5.9, cl: 102, hco3: 18, alt: 25, ast: 30, alp: 90, ggt: 40, tbil: 0.8, dbil: 0.2, alb: 3.4, tp: 6.5, chol: 190, ldl: 110, hdl: 40, trig: 150, glu: 110, hba1c: 5.8, trop: 0.01, ckmb: 1.5, amyl: 70, lip: 60, ldh: 200, crp: 5.0, ca: 8.1, mg: 2.0, phos: 5.5 },
            sosyodemografik: { yas: 68, cinsiyet: "Erkek", medeni_durum: "Evli", uyruk: "T.C.", ses: "Orta" },
            sikayet: { detay: "İki gündür bulantı, kusma ve idrar çıkışında azalma şikayeti. Diyabet ve hipertansiyon öyküsü mevcut." }
        },
        {
            id: "ENF-002", ai_siniflandirma: "Enfeksiyon Hastalıkları", ai_guven: 95.0,
            hemogram: { rbc: 4.5, hgb: 14.0, hct: 42.0, mcv: 93.0, mch: 31.0, mchc: 33.0, rdw: 13.0, wbc: 18.5, neu: 15.2, lym: 2.1, mon: 1.0, eos: 0.1, bas: 0.1, plt: 250, mpv: 9.0, pdw: 16.0 },
            biyokimya: { bun: 22, cre: 1.0, egfr: 85, ua: 5.0, na: 140, k: 4.1, cl: 100, hco3: 24, alt: 35, ast: 40, alp: 80, ggt: 30, tbil: 1.0, dbil: 0.3, alb: 4.0, tp: 7.0, chol: 180, ldl: 100, hdl: 50, trig: 140, glu: 95, hba1c: 5.5, trop: 0.01, ckmb: 1.2, amyl: 80, lip: 70, ldh: 280, crp: 150.0, ca: 9.5, mg: 2.1, phos: 3.5 },
            sosyodemografik: { yas: 55, cinsiyet: "Kadın", medeni_durum: "Evli", uyruk: "T.C.", ses: "Orta" },
            sikayet: { detay: "3 gündür devam eden yüksek ateş (39°C), öksürük, balgam ve nefes darlığı. Genel durum bozukluğu." }
        },
        {
            id: "HEM-003", ai_siniflandirma: "Dahiliye / Hematoloji", ai_guven: 88.0,
            hemogram: { rbc: 3.0, hgb: 8.5, hct: 26.0, mcv: 72.0, mch: 24.0, mchc: 31.0, rdw: 18.5, wbc: 6.2, neu: 3.8, lym: 1.8, mon: 0.4, eos: 0.1, bas: 0.1, plt: 310, mpv: 7.5, pdw: 15.0 },
            biyokimya: { bun: 18, cre: 0.8, egfr: 100, ua: 4.0, na: 141, k: 4.0, cl: 103, hco3: 25, alt: 20, ast: 22, alp: 70, ggt: 25, tbil: 0.6, dbil: 0.1, alb: 4.2, tp: 7.1, chol: 160, ldl: 90, hdl: 55, trig: 110, glu: 88, hba1c: 5.2, trop: 0.01, ckmb: 1.0, amyl: 65, lip: 55, ldh: 180, crp: 1.2, ca: 9.8, mg: 2.2, phos: 3.8 },
            sosyodemografik: { yas: 29, cinsiyet: "Kadın", medeni_durum: "Bekar", uyruk: "T.C.", ses: "Yüksek" },
            sikayet: { detay: "Halsizlik, çabuk yorulma, solukluk ve baş dönmesi. Merdiven çıkarken nefes nefese kalma." }
        },
        {
            id: "GAS-004", ai_siniflandirma: "Gastroenteroloji", ai_guven: 90.0,
            hemogram: { rbc: 4.8, hgb: 15.0, hct: 45.0, mcv: 90.0, mch: 30.0, mchc: 33.0, rdw: 12.5, wbc: 8.0, neu: 5.0, lym: 2.2, mon: 0.6, eos: 0.1, bas: 0.1, plt: 220, mpv: 9.2, pdw: 16.3 },
            biyokimya: { bun: 20, cre: 0.9, egfr: 95, ua: 6.0, na: 139, k: 4.2, cl: 99, hco3: 26, alt: 250, ast: 310, alp: 280, ggt: 150, tbil: 5.4, dbil: 3.1, alb: 3.9, tp: 6.8, chol: 210, ldl: 130, hdl: 45, trig: 160, glu: 105, hba1c: 5.6, trop: 0.01, ckmb: 1.3, amyl: 90, lip: 80, ldh: 230, crp: 8.0, ca: 9.3, mg: 2.0, phos: 3.3 },
            sosyodemografik: { yas: 48, cinsiyet: "Erkek", medeni_durum: "Evli", uyruk: "T.C.", ses: "Yüksek" },
            sikayet: { detay: "Bir haftadır devam eden karın ağrısı, gözlerde ve ciltte sararma, idrar renginde koyulaşma." }
        },
        {
            id: "SA-005", ai_siniflandirma: "Aile Hekimliği (Sağlıklı)", ai_guven: 99.0,
            hemogram: { rbc: 5.0, hgb: 15.5, hct: 46.0, mcv: 91.0, mch: 30.5, mchc: 33.5, rdw: 12.8, wbc: 7.0, neu: 4.2, lym: 2.1, mon: 0.5, eos: 0.15, bas: 0.05, plt: 280, mpv: 8.5, pdw: 15.5 },
            biyokimya: { bun: 15, cre: 0.85, egfr: 110, ua: 5.5, na: 140, k: 4.0, cl: 101, hco3: 25, alt: 28, ast: 25, alp: 75, ggt: 30, tbil: 0.7, dbil: 0.2, alb: 4.5, tp: 7.2, chol: 175, ldl: 95, hdl: 55, trig: 120, glu: 90, hba1c: 5.1, trop: 0.01, ckmb: 1.1, amyl: 75, lip: 65, ldh: 170, crp: 0.5, ca: 9.7, mg: 2.1, phos: 3.6 },
            sosyodemografik: { yas: 35, cinsiyet: "Erkek", medeni_durum: "Bekar", uyruk: "T.C.", ses: "Orta" },
            sikayet: { detay: "Yıllık rutin kontrol amaçlı başvuru. Herhangi bir şikayeti yok." }
        },
        // YENİ EKLENEN VAKALAR (6-25)
        {
            id: "KAR-006", ai_siniflandirma: "Kardiyoloji", ai_guven: 97.2,
            hemogram: { rbc: 4.7, hgb: 14.8, hct: 44.0, mcv: 92.0, mch: 30.0, mchc: 33.0, rdw: 13.1, wbc: 11.5, neu: 8.1, lym: 2.5, mon: 0.7, eos: 0.1, bas: 0.1, plt: 210, mpv: 9.5, pdw: 16.5 },
            biyokimya: { bun: 25, cre: 1.1, egfr: 75, ua: 6.5, na: 137, k: 4.3, cl: 98, hco3: 23, alt: 45, ast: 55, alp: 85, ggt: 50, tbil: 0.9, dbil: 0.3, alb: 4.1, tp: 6.9, chol: 240, ldl: 160, hdl: 35, trig: 200, glu: 120, hba1c: 6.0, trop: 2.5, ckmb: 30.0, amyl: 80, lip: 70, ldh: 300, crp: 15.0, ca: 9.2, mg: 1.9, phos: 3.0 },
            sosyodemografik: { yas: 62, cinsiyet: "Erkek", medeni_durum: "Evli", uyruk: "T.C.", ses: "Yüksek" },
            sikayet: { detay: "Göğüste baskı tarzında ağrı, sol kola ve çeneye yayılan ağrı. Soğuk terleme ve bulantı. 3 saattir devam ediyor." }
        },
        {
            id: "END-007", ai_siniflandirma: "Endokrinoloji", ai_guven: 94.0,
            hemogram: { rbc: 4.2, hgb: 12.5, hct: 38.0, mcv: 90.0, mch: 29.0, mchc: 32.5, rdw: 14.0, wbc: 9.0, neu: 5.5, lym: 2.8, mon: 0.5, eos: 0.1, bas: 0.1, plt: 290, mpv: 8.8, pdw: 15.8 },
            biyokimya: { bun: 35, cre: 1.3, egfr: 60, ua: 7.0, na: 132, k: 5.8, cl: 95, hco3: 12, alt: 30, ast: 28, alp: 70, ggt: 25, tbil: 0.7, dbil: 0.2, alb: 3.8, tp: 6.7, chol: 190, ldl: 110, hdl: 45, trig: 160, glu: 450, hba1c: 11.2, trop: 0.01, ckmb: 1.0, amyl: 100, lip: 85, ldh: 210, crp: 3.0, ca: 9.0, mg: 1.8, phos: 4.8 },
            sosyodemografik: { yas: 24, cinsiyet: "Kadın", medeni_durum: "Bekar", uyruk: "T.C.", ses: "Orta" },
            sikayet: { detay: "Aşırı susama, sık idrara çıkma, karın ağrısı, bulantı ve kusma. Ağızda aseton kokusu. Bilinç bulanıklığı." }
        },
        {
            id: "NOR-008", ai_siniflandirma: "Nöroloji", ai_guven: 89.5,
            hemogram: { rbc: 4.9, hgb: 15.2, hct: 45.5, mcv: 91.0, mch: 30.5, mchc: 33.0, rdw: 12.9, wbc: 7.8, neu: 4.5, lym: 2.5, mon: 0.6, eos: 0.1, bas: 0.1, plt: 230, mpv: 9.0, pdw: 16.0 },
            biyokimya: { bun: 19, cre: 0.9, egfr: 98, ua: 5.8, na: 140, k: 4.0, cl: 101, hco3: 25, alt: 22, ast: 20, alp: 65, ggt: 20, tbil: 0.6, dbil: 0.2, alb: 4.3, tp: 7.0, chol: 180, ldl: 100, hdl: 50, trig: 140, glu: 100, hba1c: 5.4, trop: 0.01, ckmb: 1.1, amyl: 70, lip: 60, ldh: 180, crp: 1.0, ca: 9.6, mg: 2.0, phos: 3.5 },
            sosyodemografik: { yas: 71, cinsiyet: "Erkek", medeni_durum: "Evli", uyruk: "T.C.", ses: "Düşük" },
            sikayet: { detay: "Ani başlayan konuşma bozukluğu (peltek konuşma), yüzün sol tarafında kayma ve sol kolda güçsüzlük." }
        },
        {
            id: "ROM-009", ai_siniflandirma: "Romatoloji", ai_guven: 91.0,
            hemogram: { rbc: 3.8, hgb: 11.5, hct: 35.0, mcv: 92.0, mch: 30.0, mchc: 33.0, rdw: 15.5, wbc: 9.5, neu: 6.0, lym: 2.7, mon: 0.6, eos: 0.1, bas: 0.1, plt: 450, mpv: 8.0, pdw: 15.0 },
            biyokimya: { bun: 16, cre: 0.7, egfr: 110, ua: 3.5, na: 139, k: 4.1, cl: 102, hco3: 24, alt: 25, ast: 23, alp: 80, ggt: 30, tbil: 0.5, dbil: 0.1, alb: 3.9, tp: 7.5, chol: 170, ldl: 90, hdl: 50, trig: 130, glu: 92, hba1c: 5.3, trop: 0.01, ckmb: 1.0, amyl: 60, lip: 50, ldh: 200, crp: 45.0, ca: 9.4, mg: 2.1, phos: 3.3 },
            sosyodemografik: { yas: 45, cinsiyet: "Kadın", medeni_durum: "Evli", uyruk: "T.C.", ses: "Orta" },
            sikayet: { detay: "Sabahları belirgin olan el ve ayak eklemlerinde şişlik, ağrı ve hareket kısıtlılığı. Yaklaşık 1 saattir süren sabah tutukluğu." }
        },
        {
            id: "PUL-010", ai_siniflandirma: "Pulmonoloji (Göğüs)", ai_guven: 93.5,
            hemogram: { rbc: 5.5, hgb: 17.0, hct: 50.0, mcv: 90.0, mch: 31.0, mchc: 34.0, rdw: 13.5, wbc: 8.5, neu: 5.0, lym: 2.8, mon: 0.5, eos: 0.1, bas: 0.1, plt: 260, mpv: 9.1, pdw: 16.2 },
            biyokimya: { bun: 24, cre: 1.0, egfr: 88, ua: 6.8, na: 142, k: 4.0, cl: 97, hco3: 30, alt: 28, ast: 30, alp: 75, ggt: 35, tbil: 0.8, dbil: 0.2, alb: 4.0, tp: 6.9, chol: 200, ldl: 120, hdl: 40, trig: 170, glu: 105, hba1c: 5.7, trop: 0.01, ckmb: 1.2, amyl: 75, lip: 65, ldh: 220, crp: 4.0, ca: 9.5, mg: 2.0, phos: 3.4 },
            sosyodemografik: { yas: 67, cinsiyet: "Erkek", medeni_durum: "Evli", uyruk: "T.C.", ses: "Orta" },
            sikayet: { detay: "Uzun yıllardır sigara içiyor. Son zamanlarda artan öksürük, balgam çıkarma ve özellikle eforla gelen nefes darlığı." }
        },
        {
            id: "HEM-011", ai_siniflandirma: "Hematoloji", ai_guven: 96.0,
            hemogram: { rbc: 2.5, hgb: 7.0, hct: 21.0, mcv: 105.0, mch: 33.0, mchc: 31.5, rdw: 19.0, wbc: 3.1, neu: 1.2, lym: 1.5, mon: 0.3, eos: 0.05, bas: 0.05, plt: 80, mpv: 10.5, pdw: 17.0 },
            biyokimya: { bun: 22, cre: 0.9, egfr: 95, ua: 5.0, na: 138, k: 4.2, cl: 100, hco3: 25, alt: 30, ast: 35, alp: 90, ggt: 40, tbil: 1.5, dbil: 0.4, alb: 3.7, tp: 6.5, chol: 160, ldl: 90, hdl: 45, trig: 120, glu: 90, hba1c: 5.4, trop: 0.01, ckmb: 1.0, amyl: 70, lip: 60, ldh: 450, crp: 5.0, ca: 9.1, mg: 2.0, phos: 3.0 },
            sosyodemografik: { yas: 58, cinsiyet: "Erkek", medeni_durum: "Evli", uyruk: "T.C.", ses: "Orta" },
            sikayet: { detay: "Halsizlik, yorgunluk, bacaklarda morluklar ve diş eti kanaması. Pansitopeni saptandı." }
        },
        {
            id: "GAS-012", ai_siniflandirma: "Gastroenteroloji", ai_guven: 92.0,
            hemogram: { rbc: 3.5, hgb: 10.0, hct: 30.0, mcv: 80.0, mch: 27.0, mchc: 32.0, rdw: 16.0, wbc: 6.5, neu: 4.0, lym: 1.8, mon: 0.5, eos: 0.1, bas: 0.1, plt: 190, mpv: 8.5, pdw: 15.5 },
            biyokimya: { bun: 45, cre: 1.2, egfr: 70, ua: 6.0, na: 136, k: 3.8, cl: 99, hco3: 23, alt: 40, ast: 42, alp: 80, ggt: 35, tbil: 1.0, dbil: 0.3, alb: 3.0, tp: 6.0, chol: 150, ldl: 80, hdl: 40, trig: 140, glu: 95, hba1c: 5.6, trop: 0.01, ckmb: 1.1, amyl: 75, lip: 65, ldh: 200, crp: 8.0, ca: 8.8, mg: 1.9, phos: 3.1 },
            sosyodemografik: { yas: 75, cinsiyet: "Kadın", medeni_durum: "Dul", uyruk: "T.C.", ses: "Düşük" },
            sikayet: { detay: "Kahve telvesi şeklinde kusma ve siyah renkli (melena) dışkılama. Mide ağrısı öyküsü." }
        },
        {
            id: "NEF-013", ai_siniflandirma: "Nefroloji", ai_guven: 88.5,
            hemogram: { rbc: 4.0, hgb: 12.0, hct: 36.0, mcv: 90.0, mch: 30.0, mchc: 33.0, rdw: 14.0, wbc: 8.0, neu: 5.0, lym: 2.2, mon: 0.6, eos: 0.1, bas: 0.1, plt: 240, mpv: 9.0, pdw: 16.0 },
            biyokimya: { bun: 28, cre: 1.5, egfr: 55, ua: 7.5, na: 140, k: 4.5, cl: 103, hco3: 22, alt: 20, ast: 18, alp: 70, ggt: 25, tbil: 0.7, dbil: 0.2, alb: 3.5, tp: 6.8, chol: 210, ldl: 130, hdl: 45, trig: 160, glu: 140, hba1c: 6.2, trop: 0.01, ckmb: 1.0, amyl: 65, lip: 55, ldh: 190, crp: 2.0, ca: 8.5, mg: 2.2, phos: 4.0 },
            sosyodemografik: { yas: 59, cinsiyet: "Erkek", medeni_durum: "Evli", uyruk: "T.C.", ses: "Orta" },
            sikayet: { detay: "Bacaklarda ve göz kapaklarında ödem. İdrar miktarında azalma ve köpüklü idrar yapma. (Nefrotik Sendrom şüphesi)" }
        },
        {
            id: "ENF-014", ai_siniflandirma: "Enfeksiyon Hastalıkları", ai_guven: 90.5,
            hemogram: { rbc: 4.6, hgb: 14.5, hct: 43.0, mcv: 91.0, mch: 30.0, mchc: 33.0, rdw: 13.0, wbc: 14.0, neu: 10.5, lym: 2.5, mon: 0.8, eos: 0.1, bas: 0.1, plt: 200, mpv: 9.2, pdw: 16.4 },
            biyokimya: { bun: 20, cre: 0.9, egfr: 95, ua: 5.0, na: 138, k: 3.9, cl: 100, hco3: 24, alt: 55, ast: 60, alp: 95, ggt: 45, tbil: 1.2, dbil: 0.4, alb: 4.0, tp: 7.0, chol: 180, ldl: 100, hdl: 50, trig: 140, glu: 100, hba1c: 5.5, trop: 0.01, ckmb: 1.2, amyl: 80, lip: 70, ldh: 250, crp: 90.0, ca: 9.3, mg: 2.0, phos: 3.3 },
            sosyodemografik: { yas: 33, cinsiyet: "Kadın", medeni_durum: "Bekar", uyruk: "T.C.", ses: "Yüksek" },
            sikayet: { detay: "Ateş, baş ağrısı, bulantı, kusma ve ensede sertlik. Fotofobi mevcut. (Menenjit şüphesi)" }
        },
        {
            id: "KAR-015", ai_siniflandirma: "Kardiyoloji (KKY)", ai_guven: 95.5,
            hemogram: { rbc: 3.9, hgb: 11.8, hct: 36.0, mcv: 91.0, mch: 29.5, mchc: 32.5, rdw: 15.0, wbc: 7.2, neu: 4.5, lym: 2.0, mon: 0.5, eos: 0.1, bas: 0.1, plt: 190, mpv: 9.8, pdw: 16.8 },
            biyokimya: { bun: 50, cre: 1.8, egfr: 40, ua: 8.0, na: 135, k: 4.8, cl: 97, hco3: 21, alt: 60, ast: 75, alp: 110, ggt: 65, tbil: 1.4, dbil: 0.5, alb: 3.2, tp: 6.2, chol: 170, ldl: 90, hdl: 38, trig: 150, glu: 115, hba1c: 5.9, trop: 0.05, ckmb: 2.0, amyl: 85, lip: 75, ldh: 280, crp: 12.0, ca: 8.7, mg: 1.8, phos: 4.2 },
            sosyodemografik: { yas: 78, cinsiyet: "Kadın", medeni_durum: "Dul", uyruk: "T.C.", ses: "Düşük" },
            sikayet: { detay: "Giderek artan nefes darlığı, geceleri yatarken boğulma hissi (PND), bacaklarda şişlik. Kalp yetmezliği öyküsü mevcut." }
        },
        {
            id: "END-016", ai_siniflandirma: "Endokrinoloji", ai_guven: 91.5,
            hemogram: { rbc: 4.3, hgb: 13.0, hct: 39.0, mcv: 90.0, mch: 30.0, mchc: 33.0, rdw: 13.2, wbc: 6.0, neu: 3.5, lym: 2.0, mon: 0.4, eos: 0.05, bas: 0.05, plt: 220, mpv: 8.7, pdw: 15.7 },
            biyokimya: { bun: 14, cre: 0.7, egfr: 115, ua: 4.0, na: 144, k: 3.2, cl: 105, hco3: 26, alt: 20, ast: 18, alp: 60, ggt: 20, tbil: 0.5, dbil: 0.1, alb: 4.2, tp: 7.0, chol: 230, ldl: 150, hdl: 50, trig: 140, glu: 85, hba1c: 5.0, trop: 0.01, ckmb: 1.0, amyl: 70, lip: 60, ldh: 160, crp: 0.8, ca: 11.2, mg: 2.0, phos: 2.5 },
            sosyodemografik: { yas: 52, cinsiyet: "Kadın", medeni_durum: "Evli", uyruk: "T.C.", ses: "Yüksek" },
            sikayet: { detay: "Halsizlik, kabızlık, kemik ağrıları ve çok su içme. (Hiperkalsemi / Paratiroid şüphesi)" }
        },
        {
            id: "NOR-017", ai_siniflandirma: "Nöroloji (Epilepsi)", ai_guven: 87.0,
            hemogram: { rbc: 4.8, hgb: 15.0, hct: 44.0, mcv: 90.0, mch: 30.0, mchc: 33.0, rdw: 13.0, wbc: 7.0, neu: 4.2, lym: 2.1, mon: 0.5, eos: 0.1, bas: 0.1, plt: 270, mpv: 8.9, pdw: 15.9 },
            biyokimya: { bun: 15, cre: 0.8, egfr: 105, ua: 5.5, na: 140, k: 4.0, cl: 101, hco3: 25, alt: 25, ast: 22, alp: 75, ggt: 30, tbil: 0.7, dbil: 0.2, alb: 4.4, tp: 7.1, chol: 180, ldl: 100, hdl: 55, trig: 120, glu: 90, hba1c: 5.2, trop: 0.01, ckmb: 1.1, amyl: 75, lip: 65, ldh: 170, crp: 0.5, ca: 9.5, mg: 2.1, phos: 3.6 },
            sosyodemografik: { yas: 28, cinsiyet: "Erkek", medeni_durum: "Bekar", uyruk: "T.C.", ses: "Orta" },
            sikayet: { detay: "Ani bilinç kaybı, tüm vücutta kasılma ve titreme (jeneralize tonik-klonik nöbet). Sonrasında 10-15 dk uyku hali." }
        },
        {
            id: "PUL-018", ai_siniflandirma: "Pulmonoloji (Astım)", ai_guven: 90.0,
            hemogram: { rbc: 4.7, hgb: 14.8, hct: 43.5, mcv: 91.0, mch: 30.5, mchc: 33.0, rdw: 13.3, wbc: 9.8, neu: 5.5, lym: 3.0, mon: 0.6, eos: 0.6, bas: 0.1, plt: 300, mpv: 8.5, pdw: 15.5 },
            biyokimya: { bun: 17, cre: 0.8, egfr: 105, ua: 5.0, na: 139, k: 4.1, cl: 100, hco3: 26, alt: 20, ast: 19, alp: 70, ggt: 25, tbil: 0.6, dbil: 0.2, alb: 4.1, tp: 6.9, chol: 170, ldl: 95, hdl: 50, trig: 110, glu: 95, hba1c: 5.4, trop: 0.01, ckmb: 1.0, amyl: 70, lip: 60, ldh: 180, crp: 1.5, ca: 9.7, mg: 2.0, phos: 3.4 },
            sosyodemografik: { yas: 19, cinsiyet: "Kadın", medeni_durum: "Bekar", uyruk: "T.C.", ses: "Yüksek" },
            sikayet: { detay: "Özellikle geceleri ve eforla gelen öksürük, hırıltılı solunum ve nefes darlığı atakları. (Yüksek Eozinofil dikkat çekici)" }
        },
        {
            id: "HEM-019", ai_siniflandirma: "Hematoloji (Lenfoma)", ai_guven: 85.0,
            hemogram: { rbc: 3.7, hgb: 11.0, hct: 33.0, mcv: 88.0, mch: 29.0, mchc: 32.5, rdw: 15.8, wbc: 12.0, neu: 7.0, lym: 3.5, mon: 1.2, eos: 0.2, bas: 0.1, plt: 280, mpv: 9.0, pdw: 16.0 },
            biyokimya: { bun: 20, cre: 1.0, egfr: 90, ua: 9.5, na: 137, k: 4.3, cl: 99, hco3: 24, alt: 35, ast: 40, alp: 150, ggt: 55, tbil: 0.9, dbil: 0.3, alb: 3.6, tp: 7.0, chol: 190, ldl: 110, hdl: 45, trig: 150, glu: 100, hba1c: 5.6, trop: 0.01, ckmb: 1.2, amyl: 80, lip: 70, ldh: 600, crp: 35.0, ca: 9.0, mg: 1.9, phos: 4.0 },
            sosyodemografik: { yas: 64, cinsiyet: "Erkek", medeni_durum: "Evli", uyruk: "T.C.", ses: "Orta" },
            sikayet: { detay: "Ateş, gece terlemesi, kilo kaybı ve boyunda ağrısız, büyüyen lenf nodları. (Yüksek LDH, Ürik Asit)" }
        },
        {
            id: "GAS-020", ai_siniflandirma: "Gastroenteroloji (IBD)", ai_guven: 91.0,
            hemogram: { rbc: 3.6, hgb: 10.5, hct: 32.0, mcv: 82.0, mch: 27.0, mchc: 31.5, rdw: 16.5, wbc: 10.5, neu: 7.0, lym: 2.5, mon: 0.8, eos: 0.1, bas: 0.1, plt: 480, mpv: 8.2, pdw: 15.2 },
            biyokimya: { bun: 15, cre: 0.7, egfr: 110, ua: 4.0, na: 138, k: 3.7, cl: 101, hco3: 23, alt: 25, ast: 28, alp: 80, ggt: 30, tbil: 0.6, dbil: 0.2, alb: 2.9, tp: 6.0, chol: 160, ldl: 90, hdl: 40, trig: 130, glu: 90, hba1c: 5.3, trop: 0.01, ckmb: 1.0, amyl: 70, lip: 60, ldh: 210, crp: 60.0, ca: 8.9, mg: 1.8, phos: 3.0 },
            sosyodemografik: { yas: 31, cinsiyet: "Kadın", medeni_durum: "Evli", uyruk: "T.C.", ses: "Orta" },
            sikayet: { detay: "Kronik kanlı ishal, karın ağrısı, kilo kaybı ve halsizlik. (Düşük Albumin, Yüksek CRP, Trombositoz)" }
        },
        {
            id: "ROM-021", ai_siniflandirma: "Romatoloji (SLE)", ai_guven: 88.0,
            hemogram: { rbc: 3.5, hgb: 10.2, hct: 31.0, mcv: 85.0, mch: 28.0, mchc: 32.0, rdw: 15.0, wbc: 2.9, neu: 1.5, lym: 1.0, mon: 0.3, eos: 0.05, bas: 0.05, plt: 130, mpv: 9.5, pdw: 16.5 },
            biyokimya: { bun: 30, cre: 1.4, egfr: 65, ua: 6.5, na: 137, k: 4.0, cl: 100, hco3: 22, alt: 40, ast: 45, alp: 75, ggt: 35, tbil: 0.8, dbil: 0.2, alb: 3.4, tp: 6.8, chol: 180, ldl: 100, hdl: 45, trig: 150, glu: 95, hba1c: 5.5, trop: 0.01, ckmb: 1.1, amyl: 75, lip: 65, ldh: 240, crp: 20.0, ca: 9.0, mg: 1.9, phos: 3.3 },
            sosyodemografik: { yas: 26, cinsiyet: "Kadın", medeni_durum: "Bekar", uyruk: "T.C.", ses: "Yüksek" },
            sikayet: { detay: "Eklemlerde ağrı, yüzde kelebek şeklinde döküntü, ateş ve yorgunluk. (Lökopeni, Trombositopeni, Böbrek tutulumu)" }
        },
        {
            id: "NEF-022", ai_siniflandirma: "Nefroloji (Hipertansiyon)", ai_guven: 85.5,
            hemogram: { rbc: 5.1, hgb: 15.8, hct: 47.0, mcv: 91.0, mch: 30.5, mchc: 33.5, rdw: 13.0, wbc: 6.5, neu: 4.0, lym: 2.0, mon: 0.4, eos: 0.05, bas: 0.05, plt: 250, mpv: 9.0, pdw: 16.0 },
            biyokimya: { bun: 22, cre: 1.1, egfr: 80, ua: 6.2, na: 141, k: 3.8, cl: 102, hco3: 26, alt: 28, ast: 26, alp: 80, ggt: 35, tbil: 0.9, dbil: 0.3, alb: 4.3, tp: 7.0, chol: 220, ldl: 140, hdl: 40, trig: 180, glu: 108, hba1c: 5.7, trop: 0.01, ckmb: 1.0, amyl: 70, lip: 60, ldh: 190, crp: 1.0, ca: 9.6, mg: 2.0, phos: 3.5 },
            sosyodemografik: { yas: 50, cinsiyet: "Erkek", medeni_durum: "Evli", uyruk: "T.C.", ses: "Yüksek" },
            sikayet: { detay: "Baş ağrısı ve ensede zonklama. Rutin ölçümde kan basıncı 170/100 mmHg saptandı. Ailede hipertansiyon öyküsü." }
        },
        {
            id: "END-023", ai_siniflandirma: "Endokrinoloji (Hipotiroidi)", ai_guven: 93.0,
            hemogram: { rbc: 3.8, hgb: 11.5, hct: 35.0, mcv: 92.0, mch: 30.0, mchc: 32.5, rdw: 14.5, wbc: 5.5, neu: 3.0, lym: 2.0, mon: 0.4, eos: 0.05, bas: 0.05, plt: 230, mpv: 8.8, pdw: 15.8 },
            biyokimya: { bun: 16, cre: 0.8, egfr: 100, ua: 4.5, na: 140, k: 4.1, cl: 101, hco3: 25, alt: 20, ast: 18, alp: 65, ggt: 22, tbil: 0.6, dbil: 0.2, alb: 4.0, tp: 6.8, chol: 280, ldl: 180, hdl: 45, trig: 190, glu: 90, hba1c: 5.3, trop: 0.01, ckmb: 1.0, amyl: 65, lip: 55, ldh: 200, crp: 1.2, ca: 9.4, mg: 2.1, phos: 3.4 },
            sosyodemografik: { yas: 47, cinsiyet: "Kadın", medeni_durum: "Evli", uyruk: "T.C.", ses: "Orta" },
            sikayet: { detay: "Halsizlik, yorgunluk, üşüme hissi, kabızlık ve kilo alma. Ciltte kuruluk ve saçlarda dökülme. (Yüksek Kolesterol)" }
        },
        {
            id: "SA-024", ai_siniflandirma: "Aile Hekimliği (Sağlıklı)", ai_guven: 98.5,
            hemogram: { rbc: 4.9, hgb: 15.1, hct: 45.0, mcv: 90.5, mch: 30.0, mchc: 33.0, rdw: 12.7, wbc: 6.8, neu: 4.1, lym: 2.0, mon: 0.5, eos: 0.1, bas: 0.1, plt: 260, mpv: 8.6, pdw: 15.6 },
            biyokimya: { bun: 14, cre: 0.8, egfr: 112, ua: 5.2, na: 141, k: 4.2, cl: 102, hco3: 25, alt: 24, ast: 21, alp: 70, ggt: 28, tbil: 0.8, dbil: 0.2, alb: 4.6, tp: 7.3, chol: 165, ldl: 90, hdl: 60, trig: 110, glu: 88, hba1c: 5.0, trop: 0.01, ckmb: 1.0, amyl: 72, lip: 62, ldh: 165, crp: 0.4, ca: 9.8, mg: 2.2, phos: 3.7 },
            sosyodemografik: { yas: 42, cinsiyet: "Kadın", medeni_durum: "Evli", uyruk: "T.C.", ses: "Yüksek" },
            sikayet: { detay: "Check-up amaçlı başvuru. Herhangi bir şikayeti yok, bilinen hastalığı yok." }
        },
        {
            id: "ENF-025", ai_siniflandirma: "Enfeksiyon (Sepsis)", ai_guven: 96.5,
            hemogram: { rbc: 3.2, hgb: 9.5, hct: 29.0, mcv: 90.0, mch: 29.0, mchc: 32.0, rdw: 15.5, wbc: 22.5, neu: 19.0, lym: 1.5, mon: 1.5, eos: 0.1, bas: 0.4, plt: 90, mpv: 11.0, pdw: 17.5 },
            biyokimya: { bun: 70, cre: 2.5, egfr: 30, ua: 8.0, na: 134, k: 5.2, cl: 96, hco3: 16, alt: 80, ast: 95, alp: 120, ggt: 70, tbil: 2.0, dbil: 0.8, alb: 3.0, tp: 6.0, chol: 140, ldl: 70, hdl: 30, trig: 160, glu: 160, hba1c: 6.0, trop: 0.03, ckmb: 1.8, amyl: 110, lip: 90, ldh: 400, crp: 250.0, ca: 8.5, mg: 1.7, phos: 4.8 },
            sosyodemografik: { yas: 80, cinsiyet: "Erkek", medeni_durum: "Dul", uyruk: "T.C.", ses: "Düşük" },
            sikayet: { detay: "Genel durum bozukluğu, yüksek ateş, tansiyon düşüklüğü, bilinç bulanıklığı ve idrar çıkışında azalma. (Sepsis ve septik şok tablosu)" }
        }
    ];


    // -----------------------------------------------------------------
    // 2. DOM ELEMENTLERİ (YENİLER EKLENDİ)
    // -----------------------------------------------------------------
    const listingsSection = document.querySelector('.listings');
    const filterForm = document.getElementById('filter-form');
    const mainSearchForm = document.getElementById('main-search-form');
    const searchInput = document.getElementById('search-input');
    
    const vakaDetayModal = document.getElementById('vaka-detay-modal');
    const vakaDetayIcerik = document.getElementById('vaka-detay-icerik');

    // YENİ: Filtre Arama ve Sıfırlama
    const filterSearchInput = document.getElementById('filter-search-input');
    const btnFilterReset = document.getElementById('btn-filter-reset');


    // -----------------------------------------------------------------
    // 3. VAKA RENDER ETME FONKSİYONU (Değişiklik Yok)
    // -----------------------------------------------------------------
    function renderVakalar(vakalar) {
        listingsSection.innerHTML = '<h2>Vaka Sonuçları</h2>';

        if (vakalar.length === 0) {
            listingsSection.innerHTML += '<p>Filtrelerinizle eşleşen vaka bulunamadı.</p>';
            return;
        }

        vakalar.forEach(vaka => {
            const vakaKarti = `
                <article class="card vaka-karti-tiklanabilir" data-vaka-id="${vaka.id}">
                    <div class="card-content">
                        <h3>Vaka ID: ${vaka.id}</h3>
                        <p><strong>Yaş:</strong> ${vaka.sosyodemografik.yas}, <strong>Cinsiyet:</strong> ${vaka.sosyodemografik.cinsiyet}</p>
                        <p><strong>Şikayet:</strong> ${vaka.sikayet.detay.substring(0, 100)}...</p>
                        <p class="diagnosis">AI Sınıflandırması: ${vaka.ai_siniflandirma}</p>
                        <p class="confidence">Güven Skoru: ${vaka.ai_guven}%</p>
                    </div>
                </article>
            `;
            listingsSection.innerHTML += vakaKarti;
        });
    }

    // -----------------------------------------------------------------
    // 4. FİLTRELEME VE ARAMA FONKSİYONLARI (Değişiklik Yok)
    // -----------------------------------------------------------------
    function tumVakalariFiltreleVeAra() {
        const searchTerm = searchInput.value.toLowerCase();
        const getVal = (id) => document.getElementById(id).value;
        const getNum = (id) => parseFloat(getVal(id)) || null;
        const cinsiyetFiltre = getVal('cinsiyet_input').toLowerCase();
        const medeniFiltre = getVal('medeni_input').toLowerCase();
        const uyrukFiltre = getVal('uyruk_input').toLowerCase();
        const sesFiltre = getVal('ses_input').toLowerCase();
        const sikayetFiltre = getVal('sikayet_text').toLowerCase();
        const filtreler = {
            yas: { min: getNum('yas_min'), max: getNum('yas_max') }, rbc: { min: getNum('rbc_min'), max: getNum('rbc_max') },
            hgb: { min: getNum('hgb_min'), max: getNum('hgb_max') }, hct: { min: getNum('hct_min'), max: getNum('hct_max') },
            mcv: { min: getNum('mcv_min'), max: getNum('mcv_max') }, mch: { min: getNum('mch_min'), max: getNum('mch_max') },
            mchc: { min: getNum('mchc_min'), max: getNum('mchc_max') }, rdw: { min: getNum('rdw_min'), max: getNum('rdw_max') },
            wbc: { min: getNum('wbc_min'), max: getNum('wbc_max') }, neu: { min: getNum('neu_min'), max: getNum('neu_max') },
            lym: { min: getNum('lym_min'), max: getNum('lym_max') }, mon: { min: getNum('mon_min'), max: getNum('mon_max') },
            eos: { min: getNum('eos_min'), max: getNum('eos_max') }, bas: { min: getNum('bas_min'), max: getNum('bas_max') },
            plt: { min: getNum('plt_min'), max: getNum('plt_max') }, mpv: { min: getNum('mpv_min'), max: getNum('mpv_max') },
            pdw: { min: getNum('pdw_min'), max: getNum('pdw_max') }, bun: { min: getNum('bun_min'), max: getNum('bun_max') },
            cre: { min: getNum('cre_min'), max: getNum('cre_max') }, egfr: { min: getNum('egfr_min'), max: getNum('egfr_max') },
            ua: { min: getNum('ua_min'), max: getNum('ua_max') }, na: { min: getNum('na_min'), max: getNum('na_max') },
            k: { min: getNum('k_min'), max: getNum('k_max') }, cl: { min: getNum('cl_min'), max: getNum('cl_max') },
            hco3: { min: getNum('hco3_min'), max: getNum('hco3_max') }, alt: { min: getNum('alt_min'), max: getNum('alt_max') },
            ast: { min: getNum('ast_min'), max: getNum('ast_max') }, alp: { min: getNum('alp_min'), max: getNum('alp_max') },
            ggt: { min: getNum('ggt_min'), max: getNum('ggt_max') }, tbil: { min: getNum('tbil_min'), max: getNum('tbil_max') },
            dbil: { min: getNum('dbil_min'), max: getNum('dbil_max') }, alb: { min: getNum('alb_min'), max: getNum('alb_max') },
            tp: { min: getNum('tp_min'), max: getNum('tp_max') }, chol: { min: getNum('chol_min'), max: getNum('chol_max') },
            ldl: { min: getNum('ldl_min'), max: getNum('ldl_max') }, hdl: { min: getNum('hdl_min'), max: getNum('hdl_max') },
            trig: { min: getNum('trig_min'), max: getNum('trig_max') }, glu: { min: getNum('glu_min'), max: getNum('glu_max') },
            hba1c: { min: getNum('hba1c_min'), max: getNum('hba1c_max') }, trop: { min: getNum('trop_min'), max: getNum('trop_max') },
            ckmb: { min: getNum('ckmb_min'), max: getNum('ckmb_max') }, amyl: { min: getNum('amyl_min'), max: getNum('amyl_max') },
            lip: { min: getNum('lip_min'), max: getNum('lip_max') }, ldh: { min: getNum('ldh_min'), max: getNum('ldh_max') },
            crp: { min: getNum('crp_min'), max: getNum('crp_max') }, ca: { min: getNum('ca_min'), max: getNum('ca_max') },
            mg: { min: getNum('mg_min'), max: getNum('mg_max') }, phos: { min: getNum('phos_min'), max: getNum('phos_max') }
        };
        const filtrelenmisVakalar = vakaVeritabani.filter(vaka => {
            if (searchTerm) {
                const searchMatch = vaka.id.toLowerCase().includes(searchTerm) || vaka.sikayet.detay.toLowerCase().includes(searchTerm) || vaka.ai_siniflandirma.toLowerCase().includes(searchTerm);
                if (!searchMatch) return false;
            }
            if (cinsiyetFiltre && vaka.sosyodemografik.cinsiyet.toLowerCase() !== cinsiyetFiltre) return false;
            if (medeniFiltre && vaka.sosyodemografik.medeni_durum.toLowerCase() !== medeniFiltre) return false;
            if (uyrukFiltre && vaka.sosyodemografik.uyruk.toLowerCase() !== uyrukFiltre) return false;
            if (sesFiltre && vaka.sosyodemografik.ses.toLowerCase() !== sesFiltre) return false;
            if (sikayetFiltre && !vaka.sikayet.detay.toLowerCase().includes(sikayetFiltre)) return false;
            if (filtreler.yas.min && vaka.sosyodemografik.yas < filtreler.yas.min) return false;
            if (filtreler.yas.max && vaka.sosyodemografik.yas > filtreler.yas.max) return false;
            for (const key in vaka.hemogram) {
                if (filtreler[key]) {
                    if (filtreler[key].min && vaka.hemogram[key] < filtreler[key].min) return false;
                    if (filtreler[key].max && vaka.hemogram[key] > filtreler[key].max) return false;
                }
            }
            for (const key in vaka.biyokimya) {
                if (filtreler[key]) {
                    if (filtreler[key].min && vaka.biyokimya[key] < filtreler[key].min) return false;
                    if (filtreler[key].max && vaka.biyokimya[key] > filtreler[key].max) return false;
                }
            }
            return true;
        });
        renderVakalar(filtrelenmisVakalar);
    }

    // -----------------------------------------------------------------
    // 5. VAKA DETAY MODALI FONKSİYONLARI (Değişiklik Yok)
    // -----------------------------------------------------------------
    function vakaDetayiGoster(vakaId) {
        const vaka = vakaVeritabani.find(v => v.id === vakaId);
        if (!vaka) {
            console.error("Vaka bulunamadı:", vakaId);
            return;
        }

        const html = `
            <h2>Vaka Detayı: ${vaka.id}</h2>
            <div class="detay-bolum"><h3>AI Sınıflandırması</h3><p><strong>${vaka.ai_siniflandirma}</strong> (Güven: ${vaka.ai_guven}%)</p></div>
            <div class="detay-bolum"><h3>Başvuru Şikayeti</h3><p>${vaka.sikayet.detay}</p></div>
            <div class="detay-bolum"><h3>Sosyodemografik Bilgiler</h3><div class="detay-grup-container"><div class="detay-grup">
                <div><span>Yaş:</span> <span>${vaka.sosyodemografik.yas}</span></div>
                <div><span>Cinsiyet:</span> <span>${vaka.sosyodemografik.cinsiyet}</span></div>
                <div><span>Medeni Durum:</span> <span>${vaka.sosyodemografik.medeni_durum}</span></div>
                <div><span>Uyruk:</span> <span>${vaka.sosyodemografik.uyruk}</span></div>
                <div><span>Sosyoekonomik D.:</span> <span>${vaka.sosyodemografik.ses}</span></div>
            </div></div></div>
            <div class="detay-bolum"><h3>Laboratuvar Bulguları</h3><div class="detay-grup-container">
                <div class="detay-grup"><h4>Hemogram</h4>
                    <div><span>RBC:</span> <span>${vaka.hemogram.rbc}</span></div><div><span>HGB:</span> <span>${vaka.hemogram.hgb}</span></div><div><span>HCT:</span> <span>${vaka.hemogram.hct}</span></div>
                    <div><span>MCV:</span> <span>${vaka.hemogram.mcv}</span></div><div><span>MCH:</span> <span>${vaka.hemogram.mch}</span></div><div><span>MCHC:</span> <span>${vaka.hemogram.mchc}</span></div>
                    <div><span>RDW:</span> <span>${vaka.hemogram.rdw}</span></div><div><span>WBC:</span> <span>${vaka.hemogram.wbc}</span></div><div><span>NEU:</span> <span>${vaka.hemogram.neu}</span></div>
                    <div><span>LYM:</span> <span>${vaka.hemogram.lym}</span></div><div><span>MON:</span> <span>${vaka.hemogram.mon}</span></div><div><span>EOS:</span> <span>${vaka.hemogram.eos}</span></div>
                    <div><span>BAS:</span> <span>${vaka.hemogram.bas}</span></div><div><span>PLT:</span> <span>${vaka.hemogram.plt}</span></div><div><span>MPV:</span> <span>${vaka.hemogram.mpv}</span></div>
                    <div><span>PDW:</span> <span>${vaka.hemogram.pdw}</span></div>
                </div>
                <div class="detay-grup"><h4>Biyokimya (Böbrek & Elektrolit)</h4>
                    <div><span>Üre / BUN:</span> <span>${vaka.biyokimya.bun}</span></div><div><span>Kreatinin:</span> <span>${vaka.biyokimya.cre}</span></div><div><span>eGFR:</span> <span>${vaka.biyokimya.egfr}</span></div>
                    <div><span>Ürik Asit:</span> <span>${vaka.biyokimya.ua}</span></div><div><span>Sodyum:</span> <span>${vaka.biyokimya.na}</span></div><div><span>Potasyum:</span> <span>${vaka.biyokimya.k}</span></div>
                    <div><span>Klorür:</span> <span>${vaka.biyokimya.cl}</span></div><div><span>Bikarbonat:</span> <span>${vaka.biyokimya.hco3}</span></div>
                </div>
                <div class="detay-grup"><h4>Biyokimya (Karaciğer & Lipid)</h4>
                    <div><span>ALT:</span> <span>${vaka.biyokimya.alt}</span></div><div><span>AST:</span> <span>${vaka.biyokimya.ast}</span></div><div><span>ALP:</span> <span>${vaka.biyokimya.alp}</span></div>
                    <div><span>GGT:</span> <span>${vaka.biyokimya.ggt}</span></div><div><span>Total Bilirubin:</span> <span>${vaka.biyokimya.tbil}</span></div><div><span>Direkt Bilirubin:</span> <span>${vaka.biyokimya.dbil}</span></div>
                    <div><span>Albumin:</span> <span>${vaka.biyokimya.alb}</span></div><div><span>Total Protein:</span> <span>${vaka.biyokimya.tp}</span></div><div><span>Total Kolesterol:</span> <span>${vaka.biyokimya.chol}</span></div>
                    <div><span>LDL:</span> <span>${vaka.biyokimya.ldl}</span></div><div><span>HDL:</span> <span>${vaka.biyokimya.hdl}</span></div><div><span>Trigliserid:</span> <span>${vaka.biyokimya.trig}</span></div>
                </div>
                 <div class="detay-grup"><h4>Biyokimya (Diğer)</h4>
                    <div><span>Glukoz:</span> <span>${vaka.biyokimya.glu}</span></div><div><span>HbA1c:</span> <span>${vaka.biyokimya.hba1c}</span></div><div><span>Troponin:</span> <span>${vaka.biyokimya.trop}</span></div>
                    <div><span>CK-MB:</span> <span>${vaka.biyokimya.ckmb}</span></div><div><span>Amilaz:</span> <span>${vaka.biyokimya.amyl}</span></div><div><span>Lipaz:</span> <span>${vaka.biyokimya.lip}</span></div>
                    <div><span>LDH:</span> <span>${vaka.biyokimya.ldh}</span></div><div><span>CRP:</span> <span>${vaka.biyokimya.crp}</span></div><div><span>Kalsiyum:</span> <span>${vaka.biyokimya.ca}</span></div>
                    <div><span>Magnezyum:</span> <span>${vaka.biyokimya.mg}</span></div><div><span>Fosfor:</span> <span>${vaka.biyokimya.phos}</span></div>
                </div>
            </div></div>
        `;

        vakaDetayIcerik.innerHTML = html;
        vakaDetayModal.style.display = 'block';
    }


    // -----------------------------------------------------------------
    // 6. EVENT LISTENERS (Olay Dinleyiciler) - YENİLER EKLENDİ
    // -----------------------------------------------------------------

    // Filtre formu gönderildiğinde
    if (filterForm) {
        filterForm.addEventListener('submit', (event) => {
            event.preventDefault(); 
            tumVakalariFiltreleVeAra();
        });
    }

    // Ana arama formu gönderildiğinde
    if (mainSearchForm) {
        mainSearchForm.addEventListener('submit', (event) => {
            event.preventDefault(); 
            tumVakalariFiltreleVeAra();
        });
    }
    
    // Vaka kartlarına tıklamayı dinle
    if (listingsSection) {
        listingsSection.addEventListener('click', (event) => {
            const vakaKarti = event.target.closest('.vaka-karti-tiklanabilir');
            if (vakaKarti) {
                const vakaId = vakaKarti.dataset.vakaId;
                vakaDetayiGoster(vakaId);
            }
        });
    }

    // YENİ: Filtre Sıfırlama Butonu
    if (btnFilterReset) {
        btnFilterReset.addEventListener('click', () => {
            if (filterForm) {
                filterForm.reset(); // Form elemanlarını sıfırlar
            }
            if (searchInput) {
                searchInput.value = ''; // Ana aramayı sıfırlar
            }
            
            // Filtre aramasını da sıfırla
            if (filterSearchInput) {
                filterSearchInput.value = '';
            }
            // Gizlenen tüm filtreleri geri göster
            document.querySelectorAll('.filter-hidden').forEach(el => {
                el.classList.remove('filter-hidden');
            });
            // Tüm details etiketlerini kapat (isteğe bağlı)
            // document.querySelectorAll('.filter-category, .filter-subcategory').forEach(el => el.open = false);
            
            tumVakalariFiltreleVeAra(); // Listeyi yeniden yükler
        });
    }

    // YENİ: Filtre İçi Arama
    if (filterSearchInput) {
        filterSearchInput.addEventListener('input', () => {
            const searchTerm = filterSearchInput.value.toLowerCase().trim();

            document.querySelectorAll('.filter-category').forEach(category => {
                let categoryVisible = false;
                const categorySummary = category.querySelector('summary').textContent.toLowerCase();
                
                // Kategori özeti aramayla eşleşirse
                if (categorySummary.includes(searchTerm)) {
                    categoryVisible = true;
                    // Tüm alt öğeleri görünür yap
                    category.querySelectorAll('.filter-subcategory, .filter-subgroup').forEach(el => {
                        el.classList.remove('filter-hidden');
                        if(el.classList.contains('filter-subcategory')) {
                            el.querySelectorAll('.filter-subgroup').forEach(sg => sg.classList.remove('filter-hidden'));
                        }
                    });
                } else {
                    // Kategori özeti eşleşmiyorsa, alt öğeleri tek tek kontrol et
                    const subCategories = category.querySelectorAll('.filter-subcategory');
                    
                    if(subCategories.length > 0) {
                        // Biyokimya gibi alt kategorileri olanlar
                        subCategories.forEach(subCategory => {
                            let subCategoryVisible = false;
                            const subCategorySummary = subCategory.querySelector('summary').textContent.toLowerCase();

                            if (subCategorySummary.includes(searchTerm)) {
                                subCategoryVisible = true;
                                // Bu alt kategorinin tüm gruplarını göster
                                subCategory.querySelectorAll('.filter-subgroup').forEach(subGroup => {
                                    subGroup.classList.remove('filter-hidden');
                                });
                            } else {
                                // Alt kategori özeti de eşleşmiyorsa, içindeki grupları kontrol et
                                subCategory.querySelectorAll('.filter-subgroup').forEach(subGroup => {
                                    const label = subGroup.querySelector('label').textContent.toLowerCase();
                                    if (label.includes(searchTerm)) {
                                        subGroup.classList.remove('filter-hidden');
                                        subCategoryVisible = true; 
                                    } else {
                                        subGroup.classList.add('filter-hidden');
                                    }
                                });
                            }
                            
                            if (subCategoryVisible) {
                                subCategory.classList.remove('filter-hidden');
                                categoryVisible = true; 
                            } else {
                                subCategory.classList.add('filter-hidden');
                            }
                        });

                    } else {
                        // Hemogram gibi doğrudan alt grupları olanlar
                        category.querySelectorAll('.filter-subgroup').forEach(subGroup => {
                            const label = subGroup.querySelector('label').textContent.toLowerCase();
                            if (label.includes(searchTerm)) {
                                subGroup.classList.remove('filter-hidden');
                                categoryVisible = true;
                            } else {
                                subGroup.classList.add('filter-hidden');
                            }
                        });
                    }
                }
                
                // Ana kategori görünürlüğünü ayarla
                if (categoryVisible || searchTerm === '') {
                    category.classList.remove('filter-hidden');
                    // Arama yapılıyorsa ve kategori görünürse, açık olmaya zorla
                    if (searchTerm !== '' && categoryVisible) {
                        category.open = true;
                        // Varsa, görünür olan alt kategorileri de aç
                        category.querySelectorAll('.filter-subcategory:not(.filter-hidden)').forEach(sc => sc.open = true);
                    }
                } else {
                    category.classList.add('filter-hidden');
                }
            });
        });
    }


    // Sayfa ilk yüklendiğinde tüm vakaları göster
    renderVakalar(vakaVeritabani);


    // -----------------------------------------------------------------
    // 7. MODAL İŞLEVSELLİĞİ (Değişiklik Yok)
    // -----------------------------------------------------------------
    const loginModal = document.getElementById('login-modal');
    const registerModal = document.getElementById('register-modal');
    const loginLink = document.getElementById('login-link');
    const registerLink = document.getElementById('register-link');
    
    const allModals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.close-btn');

    if (loginLink) {
        loginLink.addEventListener('click', (e) => {
            e.preventDefault();
            if (loginModal) loginModal.style.display = 'block';
        });
    }
    
    if (registerLink) {
        registerLink.addEventListener('click', (e) => {
            e.preventDefault();
            if (registerModal) registerModal.style.display = 'block';
        });
    }

    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            btn.closest('.modal').style.display = 'none'; 
            if (btn.closest('.modal').id === 'vaka-detay-modal') {
                vakaDetayIcerik.innerHTML = "";
            }
        });
    });

    window.addEventListener('click', (event) => {
        allModals.forEach(modal => {
            if (event.target == modal) {
                modal.style.display = 'none';
                if (modal.id === 'vaka-detay-modal') {
                    vakaDetayIcerik.innerHTML = "";
                }
            }
        });
    });

    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Giriş yapılıyor... (Backend Gerekli)');
            if (loginModal) loginModal.style.display = 'none';
        });
    }

    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Kayıt olunuyor... (Backend Gerekli)');
            if (registerModal) registerModal.style.display = 'none';
        });
    }

});
