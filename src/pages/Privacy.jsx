import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Card, CardContent } from "@/components/ui/card";
import { ShieldCheck } from "lucide-react";


const TITOLARE = {
  denominazione: "Gruppo Scout FSE Velletri 1",  
  email: "velletri_1@fse.it",
  telefono: "069632239",
};

const CONSERVAZIONE_CONTATTI = "12 mesi dall'ultimo contatto";
const CONSERVAZIONE_PRENOTAZIONI = "12 mesi dal ritiro o dall'annullamento della prenotazione";

const ULTIMO_AGGIORNAMENTO = "16 dicembre 2026";

const Section = ({ title, children }) => (
  <section className="mb-8">
    <h2 className="text-xl font-bold text-[#2d5016] mb-3">{title}</h2>
    <div className="space-y-3 text-gray-700 leading-relaxed">{children}</div>
  </section>
);

export default function Privacy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 to-stone-100 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-block p-4 bg-gradient-to-br from-[#2d5016] to-[#4ade80] rounded-full mb-4">
            <ShieldCheck className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-[#2d5016] mb-4">
            Informativa sulla privacy
          </h1>
          <p className="text-lg text-gray-600">
            Come trattiamo i dati che ci invii tramite questo sito, ai sensi degli
            artt. 13 e 14 del Regolamento (UE) 2016/679 (GDPR).
          </p>
        </div>

        <Card className="shadow-xl border-0 bg-white">
          <CardContent className="p-8 md:p-10">
            <Section title="1. Titolare del trattamento">
              <p>
                Il titolare del trattamento è <strong>{TITOLARE.denominazione}</strong>{" "}
                (di seguito "il Gruppo").
              </p>
              <p>
                Contatti: email{" "}
                <a className="text-[#15803d] underline" href={`mailto:${TITOLARE.email}`}>
                  {TITOLARE.email}
                </a>
                , telefono {TITOLARE.telefono}.
              </p>
              <p>
                Il sito è gestito per conto del Gruppo da un referente incaricato, che
                tratta i dati solo su istruzione del titolare.
              </p>
            </Section>

            <Section title="2. Quali dati raccogliamo e perché">
              <div>
                <h3 className="font-semibold text-gray-900">Modulo "Contatti"</h3>
                <ul className="list-disc pl-6 space-y-1 mt-1">
                  <li>
                    <strong>Dati:</strong> nome della famiglia, email, telefono, età del
                    ragazzo (facoltativa), branca di interesse (facoltativa), testo del
                    messaggio.
                  </li>
                  <li>
                    <strong>Finalità:</strong> rispondere alla richiesta di informazioni
                    su iscrizione e attività e organizzare un eventuale incontro
                    conoscitivo.
                  </li>
                  <li>
                    <strong>Base giuridica:</strong> misure precontrattuali adottate su
                    richiesta dell'interessato (art. 6, par. 1, lett. b GDPR). Non è
                    richiesto un consenso separato.
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900">Modulo "Magazzino" (prenotazione uniformi)</h3>
                <ul className="list-disc pl-6 space-y-1 mt-1">
                  <li>
                    <strong>Dati:</strong> nome e cognome, email, telefono (facoltativo),
                    elenco di articoli, taglie e quantità prenotati.
                  </li>
                  <li>
                    <strong>Finalità:</strong> gestire la prenotazione e organizzare il
                    ritiro e il pagamento di persona in sede. Il sito non effettua vendite
                    né pagamenti online e non spedisce merce.
                  </li>
                  <li>
                    <strong>Base giuridica:</strong> misure precontrattuali su richiesta
                    dell'interessato (art. 6, par. 1, lett. b GDPR).
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900">Dati tecnici di navigazione</h3>
                <ul className="list-disc pl-6 space-y-1 mt-1">
                  <li>
                    <strong>Dati:</strong> indirizzo IP e log tecnici, trattati dai
                    fornitori di hosting e database nell'erogazione del servizio.
                  </li>
                  <li>
                    <strong>Finalità:</strong> sicurezza e corretto funzionamento del sito.
                  </li>
                  <li>
                    <strong>Base giuridica:</strong> legittimo interesse alla sicurezza
                    del sito (art. 6, par. 1, lett. f GDPR).
                  </li>
                </ul>
              </div>
            </Section>

            <Section title="3. Conferimento dei dati">
              <p>
                I campi contrassegnati con * sono necessari per poterti rispondere: senza
                di essi non possiamo gestire la richiesta. Gli altri campi sono facoltativi.
              </p>
            </Section>

            <Section title="4. Minori e dati particolari">
              <p>
                I moduli vanno compilati da un genitore o tutore. L'età del ragazzo serve
                solo a indicarti la branca adatta.
              </p>
              <p>
                Ti chiediamo di non inserire nel messaggio dati sulla salute, sulle
                convinzioni religiose o altri dati particolari. Se servono per
                l'iscrizione, vengono raccolti separatamente, di persona e con apposita
                informativa.
              </p>
            </Section>

            <Section title="5. Chi può vedere i dati">
              <p>
                I dati sono accessibili solo alle persone autorizzate del Gruppo (referente
                del sito e capi) e non vengono diffusi.
              </p>
              <p>
                Ci avvaliamo di fornitori che agiscono come responsabili del trattamento
                (art. 28 GDPR):
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Supabase: database in cui sono salvate le richieste;</li>
                <li>Vercel: hosting del sito;</li>
                <li>Brevo: invio dell'email di notifica interna al Gruppo;</li>
                <li>Google: casella email del Gruppo che riceve le notifiche.</li>
              </ul>
            </Section>

            <Section title="6. Trasferimenti fuori dallo Spazio Economico Europeo">
              <p>
                Alcuni fornitori (Vercel, Supabase, Google) hanno sede negli Stati Uniti o
                possono trattare dati fuori dallo SEE. In questo caso il trasferimento
                avviene sulla base di una decisione di adeguatezza (EU-US Data Privacy
                Framework) o di clausole contrattuali standard approvate dalla Commissione
                europea.
              </p>
            </Section>

            <Section title="7. Per quanto tempo conserviamo i dati">
              <ul className="list-disc pl-6 space-y-1">
                <li>Richieste di contatto: {CONSERVAZIONE_CONTATTI}.</li>
                <li>Prenotazioni uniformi: {CONSERVAZIONE_PRENOTAZIONI}.</li>
                <li>Log tecnici: per il tempo stabilito dai fornitori di hosting.</li>
              </ul>
              <p>
                Se la famiglia si iscrive al Gruppo, i dati dell'iscrizione sono trattati
                con la documentazione e l'informativa dedicate consegnate a inizio anno.
              </p>
            </Section>

            <Section title="8. Cookie">
              <p>
                Il sito non usa cookie di profilazione né strumenti di analisi o di
                tracciamento di terze parti, e per questo non mostra alcun banner. Non
                incorpora contenuti di terzi (video, mappe). Il link a Google Maps nel
                piè di pagina è un semplice collegamento: Google tratta dati solo se lo
                apri.
              </p>
            </Section>

            <Section title="9. I tuoi diritti">
              <p>
                Puoi chiedere l'accesso ai dati, la rettifica, la cancellazione, la
                limitazione del trattamento, la portabilità e opporti al trattamento
                (artt. 15-22 GDPR) scrivendo a{" "}
                <a className="text-[#15803d] underline" href={`mailto:${TITOLARE.email}`}>
                  {TITOLARE.email}
                </a>
                .
              </p>
              <p>
                Hai inoltre il diritto di proporre reclamo al Garante per la protezione
                dei dati personali (
                <a
                  className="text-[#15803d] underline"
                  href="https://www.garanteprivacy.it"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  www.garanteprivacy.it
                </a>
                ).
              </p>
            </Section>

            <Section title="10. Decisioni automatizzate">
              <p>Non facciamo profilazione né prendiamo decisioni basate su trattamenti automatizzati.</p>
            </Section>

            <Section title="11. Aggiornamenti">
              <p>
                Questa informativa può essere aggiornata. Ultimo aggiornamento:{" "}
                {ULTIMO_AGGIORNAMENTO}.
              </p>
            </Section>

            <div className="pt-4 border-t border-stone-200">
              <Link
                to={createPageUrl("Contatti")}
                className="text-[#15803d] font-semibold hover:underline"
              >
                Torna a Contatti
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}