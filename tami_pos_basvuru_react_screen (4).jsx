import React, { useState } from "react";
import { ChevronRight, Check, ShieldCheck, Info } from "lucide-react";

const SectionCard = ({ title, children }) => (
  <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-4">
    <div className="flex items-center gap-2">
      <ShieldCheck className="w-4 h-4 text-green-700" />
      <h2 className="text-[13px] font-semibold text-gray-900">{title}</h2>
    </div>
    {children}
  </div>
);

const Row = ({ label, value, onClick, autoFocus }) => (
  <button type="button" autoFocus={autoFocus} onClick={onClick} className="w-full text-left flex items-center justify-between border-b py-3">
    <div>
      <p className="text-[11px] text-gray-500">{label}</p>
      <p className="text-[15px] text-gray-900">{value || "Seçiniz"}</p>
    </div>
    {onClick && <ChevronRight className="w-4 h-4 text-gray-400" />}
  </button>
);

const InputRow = ({ label, value, onChange, placeholder }) => (
  <div className="border-b py-3">
    <p className="text-[11px] text-gray-500">{label}</p>
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full text-[15px] text-gray-900 outline-none mt-1"
    />
  </div>
);

export default function TamiPOSApplication() {
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);
  const [consent, setConsent] = useState(false);
  const [activeSheet, setActiveSheet] = useState(null);
  const [answers, setAnswers] = useState({ q0: "", q1: "", q2: "" });
  const [showStep3UserInfo, setShowStep3UserInfo] = useState(false);
  const [showPricingDetail, setShowPricingDetail] = useState(null);
  const [openPdf, setOpenPdf] = useState(null);
  const [pdfScrolledEnd, setPdfScrolledEnd] = useState(false);
  const [selectedPricing, setSelectedPricing] = useState(null);
  const [docChecks, setDocChecks] = useState({
    fiyatlama:false,
    taahhut:false,
    cerceve:false,
    aydinlatma:false,
    kvkk:false
  });

  const [form, setForm] = useState({
    email: "",
    phone: "",
    brand: "",
    platform: "",
    website: "https://",
    revenue: "",
    employees: "",
    branches: "",
    activity: "",
    address: "",
    job: "",
    income: "",
    incomeSource: "",
    monthlyCount: "",
    monthlyAmount: "",
    usage: "",
  });

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));
  const updateAnswer = (key, value) => setAnswers((prev) => ({ ...prev, [key]: value }));

  const step3QuestionsComplete = Object.values(answers).every((v) => v !== "");
  const step3UserInfoComplete = form.job && form.income && form.incomeSource && form.monthlyCount && form.monthlyAmount && form.usage;

  const steps = [
    "Kullanıcı İşlemleri",
    "Başvuru Bilgileri",
    "Kullanıcı Bilgileri",
    "Fiyatlama",
    "Belge Onayı",
    "İşlem Onayı",
  ];

  return (
    <>
      {loading && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-lg">
              <svg className="animate-spin h-8 w-8 text-green-700" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
              </svg>
            </div>
            <span className="text-white text-sm">Yükleniyor...</span>
          </div>
        </div>
      )}

    <div className="min-h-screen bg-gray-200 flex items-center justify-center">
      <div className="w-[390px] h-[800px] bg-black rounded-[44px] p-[8px]">
        <div className="w-full h-full bg-gray-50 rounded-[36px] overflow-hidden flex flex-col">

          <button
            onClick={() => {
              setStep(0);
              setConsent(false);
              setForm({
                email: "",
                phone: "",
                brand: "",
                platform: "",
                website: "https://",
                revenue: "",
                employees: "",
                branches: "",
                activity: "",
                address: "",
                job: "",
                income: "",
                incomeSource: "",
                monthlyCount: "",
                monthlyAmount: "",
                usage: "",
              });
            }}
            className="bg-white px-3 py-3 border-b text-center text-[13px] font-medium cursor-pointer"
          >
            Tami Sanal POS Başvuru
          </button>

          {/* Stepper */}
          <div className="bg-gray-50 px-4 py-4 border-b flex justify-between">
            {steps.map((label, i) => (
              <div key={i} className="flex flex-col items-center flex-1">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] ${i <= step ? "bg-green-700 text-white" : "bg-gray-200"}`}>
                  {i < step ? <Check className="w-3 h-3" /> : i + 1}
                </div>
                <p className="text-[10px] mt-1 text-center">{label}</p>
              </div>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 px-4 py-5 space-y-4 overflow-y-auto">

            {/* STEP 1 */}
            {step === 0 && (
              <>
                <SectionCard title="Veri Paylaşım Onayı">
                  <p className="text-[13px]">Garanti BBVA’da kayıtlı bilgileriniz Tami ile paylaşılacaktır.</p>
                  <label className="flex gap-2 mt-2 cursor-pointer" onClick={() => setOpenPdf('consent')}>
                  <input type="checkbox" checked={consent} readOnly />
                  Okudum, onaylıyorum
                </label>
                </SectionCard>

                {consent && (
                  <>
                    <SectionCard title="Kullanıcı Bilgileri">
                      <p className="text-[13px] text-gray-600">
                        Seçeceğiniz bilgiler ile adınıza Tami uygulaması üzerinde kullanıcı oluşturulacaktır, bu bilgiler ile uygulamadan login olarak sürecinizi devam ettirebilirsiniz.
                      </p>

                      <Row label="Kişisel E-mail" value={form.email} onClick={() => setActiveSheet("email")} />
                      <Row label="Kişisel Cep Telefonu" value={form.phone} onClick={() => setActiveSheet("phone")} />
                    </SectionCard>

                    <div className="flex items-start gap-2 bg-gray-100 border border-gray-200 rounded-lg px-3 py-2">
                      <Info className="w-4 h-4 text-gray-500 mt-[2px]" />
                      <p className="text-[11px] text-gray-600">
                        Tami uygulamasında Firma Yetkilisi Bireysel Login yaparak bağlı bulunduğu Tüzel firmaya ait Pos bilgilerine ulaşmaktadır.
                      </p>
                    </div>
                  </>
                )}
              </>
            )}

            {/* STEP 2 */}
            {step === 1 && (
              <SectionCard title="Başvuru Bilgileri">
                <InputRow label="Marka Adı" value={form.brand} onChange={(v) => update("brand", v)} placeholder="" />
                <Row label="Satış Platformu" value={form.platform} onClick={() => setActiveSheet("platform")} />
                <InputRow label="Web Adresi" value={form.website} onChange={(v) => update("website", v)} placeholder="https://" />
                <InputRow label="Aylık Ciro Beklentisi" value={form.revenue} onChange={(v) => update("revenue", v.replace(/[^0-9]/g, ""))} placeholder="" />
                {form.revenue && <p className="text-[11px] text-gray-500">{form.revenue} TL</p>}
                <InputRow label="Personel Sayısı" value={form.employees} onChange={(v) => update("employees", v.replace(/[^0-9]/g, ""))} placeholder="" />
                {form.employees && <p className="text-[11px] text-gray-500">{form.employees} kişi</p>}
                <InputRow label="Şube Sayısı" value={form.branches} onChange={(v) => update("branches", v.replace(/[^0-9]/g, ""))} placeholder="" />
                <InputRow label="Faaliyet Konusu" value={form.activity} onChange={(v) => update("activity", v)} placeholder="" />
                <Row label="İşyeri Adresi" value={form.address} onClick={() => setActiveSheet("address")} />
                <div className="flex items-start gap-2 bg-gray-100 border border-gray-200 rounded-lg px-3 py-2 mt-3">
                  <Info className="w-4 h-4 text-gray-500 mt-[2px]" />
                  <p className="text-[11px] text-gray-600">
                    Lütfen devam etmeden önce bilgilerinin doğruluğundan emin ol.
                  </p>
                </div>
              </SectionCard>
            )}

            {/* STEP 3 */}
            {step === 2 && (
              <>
                <SectionCard title="İş Yeri Detay Bilgiler">
                  {[
                    "Ödeme Kuruluşu ve E-Para faaliyetiniz var mı?",
                    "Posu kapalı devre cüzdan iş modelinde mi kullanacaksınız?",
                    "İşinizi evden mi yürütüyorsunuz?"
                  ].map((q, i) => (
                    <div key={i} className="space-y-1">
                      <p className="text-[13px]">{q}</p>
                      <div className="flex gap-4">
                        <label className="flex items-center gap-2 text-[13px]">
                          <input
                            type="radio"
                            name={`q${i}`}
                            checked={answers[`q${i}`] === "yes"}
                            onChange={() => updateAnswer(`q${i}`, "yes")}
                          />
                          Evet
                        </label>
                        <label className="flex items-center gap-2 text-[13px]">
                          <input
                            type="radio"
                            name={`q${i}`}
                            checked={answers[`q${i}`] === "no"}
                            onChange={() => updateAnswer(`q${i}`, "no")}
                          />
                          Hayır
                        </label>
                      </div>
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={() => setShowStep3UserInfo(true)}
                    disabled={!step3QuestionsComplete}
                    className={`w-full mt-4 py-3 rounded-lg text-[14px] font-medium ${step3QuestionsComplete ? "bg-green-700 text-white" : "bg-gray-300 text-gray-500"}`}
                  >
                    Devam
                  </button>
                </SectionCard>

                {showStep3UserInfo && (
                  <SectionCard title="Kullanıcı Bilgileri">
                    <div className="flex items-start gap-2 bg-gray-100 border border-gray-200 rounded-lg px-3 py-2">
                      <Info className="w-4 h-4 text-gray-500 mt-[2px]" />
                      <p className="text-[11px] text-gray-600">
                        Tami uygulamasında login olacak bireysel kullanıcıya ait bilgiler ile doldurulmalıdır
                      </p>
                    </div>
                    <Row label="Mesleğin" value={form.job} onClick={() => setActiveSheet("job")} autoFocus={showStep3UserInfo} />
                    <Row label="Ortalama Gelirin" value={form.income} onClick={() => setActiveSheet("income")} />
                    <Row label="Gelir Kaynağın" value={form.incomeSource} onClick={() => setActiveSheet("incomeSource")} />
                    <Row label="Aylık Tahmini İşlem Sayısı" value={form.monthlyCount} onClick={() => setActiveSheet("monthlyCount")} />
                    <Row label="Aylık Tahmini İşlem Tutarı" value={form.monthlyAmount} onClick={() => setActiveSheet("monthlyAmount")} />
                    <Row label="Tamiyi ne için kullanacaksın?" value={form.usage} onClick={() => setActiveSheet("usage")} />
                  </SectionCard>
                )}
              </>
            )}

            {/* STEP 4 - Fiyatlama */}
            {step === 3 && (
              <div className="space-y-3">

                <div className="bg-white p-4 border border-gray-200 rounded-lg space-y-2">
                  <h3 className="font-semibold text-[14px]">Komisyonlu Teklif</h3>

                  <p className="text-[13px] text-gray-700">
                    İşlem tutarı %2,99 üye işyeri ücreti (komisyon) kesintisi ile <b>ertesi gün</b> hesabınıza geçer.
                  </p>

                  <p className="text-[13px]"><b>Komisyon:</b> %2,99</p>
                  <p className="text-[13px]"><b>Hesaba Geçiş Süresi:</b> Ertesi Gün</p>

                  <p className="text-[12px] text-gray-600">
                    İlk yıl sanal pos ücretsiz olup sonraki yıllarda yıllık <b>9.900,00 TL</b>'dir.
                  </p>

                  <div className="flex gap-2 mt-2">
                    <button type="button" onClick={() => setShowPricingDetail('komisyonlu')} className="flex-1 border py-2 text-[13px]">Detaylı Bilgi</button>
                    <button
                      type="button"
                      onClick={() => { setSelectedPricing('blokeli'); setStep(4); }}
                      className="flex-1 bg-green-700 text-white py-2 text-[13px]"
                    >
                      Paketi Seç ve İlerle
                    </button>
                  </div>
                </div>

                <div className="bg-white p-4 border border-gray-200 rounded-lg space-y-2">
                  <h3 className="font-semibold text-[14px]">Blokeli Teklif</h3>

                  <p className="text-[13px] text-gray-700">
                    İşlem tutarı üye işyeri ücreti (komisyon) kesintisi olmadan, <b>30 gün</b> blokede kaldıktan sonra hesaba geçer.
                  </p>

                  <p className="text-[13px]"><b>Komisyon:</b> Kesintisiz</p>
                  <p className="text-[13px]"><b>Hesaba Geçiş Süresi:</b> 30</p>

                  <p className="text-[12px] text-gray-600">
                    İlk yıl sanal pos ücretsiz olup sonraki yıllarda yıllık <b>9.900,00 TL</b>'dir.
                  </p>

                  <div className="flex gap-2 mt-2">
                    <button type="button" onClick={() => setShowPricingDetail('blokeli')} className="flex-1 border py-2 text-[13px]">Detaylı Bilgi</button>
                    <button
                      type="button"
                      onClick={() => { setSelectedPricing('komisyonlu'); setStep(4); }}
                      className="flex-1 bg-green-700 text-white py-2 text-[13px]"
                    >
                      Paketi Seç ve İlerle
                    </button>
                  </div>
                </div>

              </div>
            )}

            {/* STEP 5 */}
            {step === 4 && (
              <>
                <SectionCard title="Sözleşme Onay">
                  <div className="space-y-2 text-[13px]">
                    <label className="flex items-center gap-2 cursor-pointer" onClick={() => setOpenPdf('fiyatlama')}>
                    <input type="checkbox" checked={docChecks.fiyatlama} readOnly /> Fiyatlama Formu
                  </label>
                    <label className="flex items-center gap-2 cursor-pointer" onClick={() => setOpenPdf('taahhut')}>
                    <input type="checkbox" checked={docChecks.taahhut} readOnly /> Sanal Pos Kullanım Taahütnamesi
                  </label>
                    <label className="flex items-center gap-2 cursor-pointer" onClick={() => setOpenPdf('cerceve')}>
                    <input type="checkbox" checked={docChecks.cerceve} readOnly /> Çerçeve Sözleşmesi
                  </label>
                    <label className="flex items-center gap-2 cursor-pointer" onClick={() => setOpenPdf('aydinlatma')}>
                    <input type="checkbox" checked={docChecks.aydinlatma} readOnly /> <span className="underline text-blue-600">Aydınlatma Metni</span>
                  </label>
                    <label className="flex items-center gap-2 cursor-pointer" onClick={() => setOpenPdf('kvkk')}>
                    <input type="checkbox" checked={docChecks.kvkk} readOnly /> <span className="underline text-blue-600">KVKK Açık Rıza Metni</span>
                  </label>
                  </div>
                  <div className="flex items-start gap-2 bg-gray-100 border border-gray-200 rounded-lg px-3 py-2 mt-3">
                    <Info className="w-4 h-4 text-gray-500 mt-[2px]" />
                    <p className="text-[11px] text-gray-600">Oluşturulan belgeler Tami ile paylaşılacaktır</p>
                  </div>
                </SectionCard>

                <SectionCard title="İYS Kanal Seçimi">
                  <p className="text-[12px] text-gray-600">Hangi kanallardan ileti almak istediğini seçmelisin.</p>
                  <div className="flex gap-4 text-[13px]">
                    <label className="flex items-center gap-2"><input type="checkbox" /> SMS</label>
                    <label className="flex items-center gap-2"><input type="checkbox" /> Arama</label>
                    <label className="flex items-center gap-2"><input type="checkbox" /> E-Posta</label>
                  </div>
                  <div className="flex items-start gap-2 bg-gray-100 border border-gray-200 rounded-lg px-3 py-2 mt-3">
                    <Info className="w-4 h-4 text-gray-500 mt-[2px]" />
                    <p className="text-[11px] text-gray-600">IYS seçimi Tami özelinde alınmaktadır</p>
                  </div>
                </SectionCard>
              </>
            )}

            {/* STEP 6 */}
            {step === 5 && (
              <div className="flex flex-col items-center justify-start text-center space-y-4">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
                  <Check className="w-10 h-10 text-green-700" />
                </div>
                <div className="text-green-700 font-semibold text-[15px]">
                  Tebrikler! Tami Sanal Pos Başvurunuz Alındı
                </div>
                <p className="text-[13px] text-gray-600 leading-relaxed max-w-[280px]">
                  Tami Sanal POS’unu kullanabilmek işlemlerini görebilmek ve gerekli tanımları yapabilmek için Tami uygulamasına sistemdeki telefon bilgilerin ile giriş yapmalısın.
                </p>
              </div>
            )}

          </div>

          {/* Bottom Sheet */}
          {showPricingDetail && (
            <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
              <div className="bg-white w-[90%] max-w-[360px] rounded-xl p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold text-[14px]">
                    {showPricingDetail === 'komisyonlu' ? 'Komisyonlu Teklif' : 'Blokeli Teklif'}
                  </h3>
                  <button onClick={() => setShowPricingDetail(null)}>✕</button>
                </div>

                <div className="text-[12px] text-gray-700 max-h-[320px] overflow-y-auto">
                  <div className="grid grid-cols-3 font-semibold border-b pb-1">
                    <span>Ürün Grubu</span>
                    <span>Komisyon (%)</span>
                    <span>Valör (Gün)</span>
                  </div>
                  {(showPricingDetail === 'komisyonlu'
                    ? [
                        ["GARANTİ BBVA KREDİ KARTLARI", "2,99", "1"],
                        ["GARANTİ BBVA BANKA KARTLARI", "1,09", "1"],
                        ["SHOP & MILES KARTLAR", "2,99", "1"],
                        ["YURT İÇİ AMERICAN EXPRESS KARTLAR", "2,99", "1"],
                        ["BONUSNET KREDİ KARTLARI", "2,99", "1"],
                        ["DİĞER BANKA-KREDİ KARTLARI", "2,99", "1"],
                        ["DİĞER BANKA-BANKA KARTLARI", "1,09", "1"],
                        ["YURT DIŞI KARTLARI", "1,99", "1"],
                        ["DİĞER", "1,99", "1"]
                      ]
                    : [
                        ["GARANTİ BBVA KREDİ KARTLARI", "0,00", "30"],
                        ["GARANTİ BBVA BANKA KARTLARI", "0,00", "16"],
                        ["SHOP & MILES KARTLAR", "0,00", "30"],
                        ["YURT İÇİ AMERICAN EXPRESS KARTLAR", "0,00", "30"],
                        ["BONUSNET KREDİ KARTLARI", "0,00", "30"],
                        ["DİĞER BANKA-KREDİ KARTLARI", "0,00", "30"],
                        ["DİĞER BANKA-BANKA KARTLARI", "0,00", "16"],
                        ["YURT DIŞI KARTLARI", "0,00", "41"],
                        ["DİĞER", "1,99", "1"]
                      ]
                  ).map((row, i) => (
                    <div key={i} className="grid grid-cols-3 py-2 border-b last:border-b-0">
                      <span className="pr-2">{row[0]}</span>
                      <span className="text-center">{row[1]}</span>
                      <span className="text-right">{row[2]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {openPdf && (
            <div className="fixed inset-0 bg-black/50 flex items-end z-50">
              <div className="w-full bg-white rounded-t-2xl p-4 space-y-3">
                <div className="text-[14px] font-semibold">
                  {({
                    consent: 'İzin Sözleşmesi',
                    fiyatlama: 'Fiyatlama Formu',
                    taahhut: 'Sanal Pos Kullanım Taahütnamesi',
                    cerceve: 'Çerçeve Sözleşmesi',
                    aydinlatma: 'Aydınlatma Metni',
                    kvkk: 'KVKK Açık Rıza Metni'
                  })[openPdf] || 'PDF'}
                </div>
                <div
                  onScroll={(e)=>{
                    const el=e.target;
                    if(el.scrollTop + el.clientHeight >= el.scrollHeight-5){
                      setPdfScrolledEnd(true);
                    }
                  }}
                  className="max-h-[40vh] overflow-y-auto text-[13px] text-gray-600 space-y-2"
                >
                  {Array.from({length:20}).map((_,i)=>(
                    <p key={i}>{i+1}. Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                  ))}
                </div>
                <button
                  onClick={()=>{
                    if(openPdf==='consent') setConsent(true);
                    if(docChecks.hasOwnProperty(openPdf)){
                      setDocChecks(prev=>({...prev,[openPdf]:true}))
                    }
                    setOpenPdf(null);
                    setPdfScrolledEnd(false);
                  }}
                  disabled={!pdfScrolledEnd}
                  className={`w-full py-3 rounded-lg ${pdfScrolledEnd?"bg-green-700 text-white":"bg-gray-300 text-gray-500"}`}
                >
                  Okudum Onayladım
                </button>
              </div>
            </div>
          )}

          {activeSheet && (
            <div className="absolute inset-0 bg-black/30 flex items-end">
              <div className="w-full bg-white rounded-t-2xl p-4 space-y-3">
                {(
                  activeSheet === "email"
                    ? ["mevlutonderozbek@gmail.com", "ozbekonder@yahoo.com"]
                    : activeSheet === "phone"
                    ? ["0533 333 33 33", "0544 444 44 44", "0555 555 55 55"]
                    : activeSheet === "platform"
                    ? ["Web sitesi", "Linkle Ödeme"]
                    : activeSheet === "address"
                    ? [
                        "Levent Mah. Büyükdere Cad. No:185, Beşiktaş / İstanbul",
                        "Maslak Mah. Eski Büyükdere Cad. No:27, Sarıyer / İstanbul",
                        "Kozyatağı Mah. İnönü Cad. No:12, Kadıköy / İstanbul"
                      ]
                    : activeSheet === "job"
                    ? ["Serbest Meslek", "Öğrenci", "Çalışan", "İşveren"]
                    : activeSheet === "income"
                    ? ["0-10K", "10K-30K", "30K-100K", "100K+"]
                    : activeSheet === "incomeSource"
                    ? ["Maaş", "Ticari Kazanç", "Yatırım", "Diğer"]
                    : activeSheet === "monthlyCount"
                    ? ["0-100", "100-500", "500-1000", "1000+"]
                    : activeSheet === "monthlyAmount"
                    ? ["0-50K", "50K-250K", "250K-1M", "1M+"]
                    : activeSheet === "usage"
                    ? ["E-Ticaret", "Hizmet Tahsilatı", "Bağış", "Diğer"]
                    : []
                ).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      update(activeSheet, item);
                      setActiveSheet(null);
                    }}
                    className="w-full flex items-center justify-between py-3 border-b text-left text-[14px]"
                  >
                    <span>{item}</span>
                    {form[activeSheet] === item && <Check className="w-4 h-4 text-green-700" />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="p-4 bg-white border-t">
            {step !== 3 && (
              <button
                onClick={() => {
                  if(loading) return;
                  setLoading(true);
                  setTimeout(()=>{
                    setStep(prev => Math.min(prev + 1, steps.length - 1));
                    setLoading(false);
                  },1000);
                }}
                disabled={
                  (step === 0 && (!consent || !form.email || !form.phone)) ||
                  (step === 1 && (!form.brand || !form.platform || !form.website || !form.revenue || !form.employees || !form.branches || !form.activity || !form.address)) ||
                  (step === 2 && (!step3QuestionsComplete || !showStep3UserInfo || !step3UserInfoComplete)) ||
                  (step === 4 && !Object.values(docChecks).every(v=>v))
                }
                className={`w-full py-3 ${(step === 0 && (!consent || !form.email || !form.phone)) ||
                  (step === 1 && (!form.brand || !form.platform || !form.website || !form.revenue || !form.employees || !form.branches || !form.activity || !form.address)) ||
                  (step === 2 && (!step3QuestionsComplete || !showStep3UserInfo || !step3UserInfoComplete)) ||
                  (step === 4 && !Object.values(docChecks).every(v=>v))
                    ? "bg-gray-300 text-gray-500"
                    : "bg-green-700 text-white"}` }
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                    </svg>
                    Yükleniyor
                  </div>
                ) : (step === 5 ? "Tami Uygulamasını İndir" : "Devam") }
              </button>
            )}
          </div>

        </div>
      </div>
    </div>      </>
  );
}
