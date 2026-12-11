/* Samo izvori koji se mogu pročitati u celini, bez kupovine i prijave. */
const SUPPORT=['Federalne rezerve Njujorka · Podrška i otpor na deviznom tržištu (engleski)','https://www.newyorkfed.org/medialibrary/media/research/epr/00v06n2/0007osle.pdf'];
const HEADSHOULDERS=['Federalne rezerve Njujorka · Obrazac glava i ramena (engleski)','https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr4.pdf'];
const OVERFIT=['Verovatnoća preprilagođavanja istorijskim podacima (engleski)','https://www.davidhbailey.com/dhbpapers/backtest-prob.pdf'];
const DEFLATED=['Šarpov koeficijent korigovan za broj isprobanih strategija (engleski)','https://www.davidhbailey.com/dhbpapers/deflated-sharpe.pdf'];

const sentimentChapter=s('Tržišne informacije i sentiment',[
  'U analizi tržišnih informacija potrebno je razdvojiti tri stvari, a to su činjenica, očekivanje i reakcija cene. Pozitivan naslov o rastu dobiti ima ograničenu vrednost ako je tržište unapred očekivalo još veći rast. Pri pripremi podataka zato čuvajte i vreme objave i vreme prijema u vašem sistemu, uz vremensku zonu, grupišite agencijske naslove koji izveštavaju o istom događaju i posebno beležite neutralnu ocenu teksta, kao i dane u kojima nijedna vest nije pristigla.',
  'Kao uvod u studiju događaja računamo prinos akcije i prinos tržišnog indeksa u istom vremenskom prozoru, pa njihova razlika predstavlja jednostavnu meru tržišno prilagođenog prinosa, a za više dana dnevne razlike možemo sabrati. U proširenom modelu beta koeficijent se procenjuje na podacima pre događaja. Tumačenje rezultata ipak otežavaju preklapanje objava i međusobna zavisnost posmatranja.'
], 'Pretpostavimo da kompanija objavi EPS od 1.20, dok je tržište očekivalo 1.35, i da objava stiže u 16:10, posle zatvaranja berze. Narednog dana akcija poraste 0.5%, ali indeks poraste 2%, pa relativna reakcija iznosi −1.5 procentnih poena, što znači da je akcija, uprkos rastu, zaostala za tržištem. Vremensku liniju zato razložite na trenutak objave, prvi trenutak u kome je signal bio raspoloživ i period merenja.',
'Ako se u istom vremenskom prozoru dogodi više događaja, sam prinos ne može pokazati koji je od njih izazvao promenu cene.',[
  q('Koji signal može koristiti objavu posle zatvaranja?', ['Signal već obračunat na tom zatvaranju','Prvi signal formiran posle objave','Signal prethodne sesije'],1,'Uslov je da informacija već bude dostupna u trenutku odluke.'),
  q('Akcija poraste 0.5%, a indeks 2%. Koliki je tržišno prilagođeni prinos?', ['+2.5 p.p.','+1.5 p.p.','−1.5 p.p.'],2,'Razlika prinosa za isti prozor je 0.5 − 2.')
],{table:table(['Podatak','Vrednost','Uloga'],[['Vreme','16:10','Dostupnost informacije'],['EPS','1.20 uz očekivanih 1.35','Iznenađenje'],['Akcija i indeks','+0.5% i +2%','Relativna reakcija']])});

const academicNotes={};

const appliedNotes = {};

function renderAcademicNotes(sourceKey) {
  const notes=[...(academicNotes[sourceKey]||[]),...(appliedNotes[sourceKey]||[])];
  if (!notes.length) return '';
  return `<div class="academic-notes">${notes.map(([title,body])=>
    `<div><h3>${esc(title)}</h3>${[body].flat().map(paragraph=>`<p>${stepen(esc(paragraph))}</p>`).join('')}</div>`).join('')}</div>`;
}
