import { Composition } from "remotion";
import { Edit } from "./Edit";
import { FPS } from "./timeline";
import { projectFrames, type Project } from "./project";
import { tolakMotor } from "./projects/tolak-motor";
import { repairPhone } from "./projects/repair-phone";
import { showroom } from "./projects/showroom";
import { stokBaru } from "./projects/stok-baru";
import { ex5Mahal } from "./projects/ex5-mahal";
import { phoneLama } from "./projects/phone-lama";
import { repairTv } from "./projects/repair-tv";
import { stokWalkthrough } from "./projects/stok-walkthrough";
import { minimalDemo } from "./projects/minimal-demo";
import { promoDeepavali } from "./projects/promo-deepavali";
import { offerBos } from "./projects/offer-bos";
import { antiScam } from "./projects/anti-scam";
import { tolakPhone } from "./projects/tolak-phone";
import { stok100 } from "./projects/stok-100";
import { lc2999 } from "./projects/lc-2999";
import { lagenda1950 } from "./projects/lagenda-1950";
import { lcV4 } from "./projects/lc-v4";
import { lagendaBiru } from "./projects/lagenda-biru";
import { ex5Restore } from "./projects/ex5-restore";
import { yamahaSport } from "./projects/yamaha-sport";
import { xmaxV1 } from "./projects/xmax-v1";
import { vario150 } from "./projects/vario150";
import { lc135Row } from "./projects/lc135-row";
import { eventLelong } from "./projects/event-lelong";
import { eventClearStock } from "./projects/event-clear-stock";
import { motorBajet } from "./projects/motor-bajet";
import { postEvent } from "./projects/post-event";
import { postEvent2 } from "./projects/post-event2";
import { tradeInBusuk } from "./projects/trade-in-busuk";
import { pcxTiga } from "./projects/pcx-tiga";
import { lcBajet } from "./projects/lc-bajet";
import { varioLaku } from "./projects/vario-laku";
import { suzukiVs125 } from "./projects/suzuki-vs125";
import { lc3900 } from "./projects/lc-3900";
import { smSport } from "./projects/sm-sport";
import { stokClear } from "./projects/stok-clear";
import { lc2014 } from "./projects/lc-2014";
import { lcMerahHitam } from "./projects/lc-merah-hitam";
import { lcV6 } from "./projects/lc-v6";
import { waveR } from "./projects/wave-r";
import { demak } from "./projects/demak";
import { waveUltimo } from "./projects/wave-ultimo";
import { beat2020 } from "./projects/beat-2020";
import { ex5DreamHitam } from "./projects/ex5-dream-hitam";
import { y15V2 } from "./projects/y15-v2";
import { lcMurah } from "./projects/lc-murah";
import { sportRider } from "./projects/sport-rider";
import { rsV2 } from "./projects/rs-v2";
import { EventPromo, EVENT_FRAMES } from "./projects/event-akhir-tahun/EventPromo";
import { OutroPreview, OUTRO_FRAMES } from "./brand/Outro19";
import { OutroTasTechPreview, TT_OUTRO_FRAMES } from "./brand/OutroTasTech";

const PROJECTS: Project[] = [tolakMotor, repairPhone, showroom, stokBaru, ex5Mahal, phoneLama, repairTv, stokWalkthrough, minimalDemo, promoDeepavali, offerBos, antiScam, tolakPhone, stok100, lc2999, lagenda1950, lcV4, lagendaBiru, ex5Restore, yamahaSport, xmaxV1, vario150, lc135Row, eventLelong, eventClearStock, motorBajet, postEvent, postEvent2, tradeInBusuk, pcxTiga, lcBajet, varioLaku, suzukiVs125, lc3900, smSport, stokClear, lc2014, lcMerahHitam, lcV6, waveR, demak, waveUltimo, beat2020, ex5DreamHitam, y15V2, lcMurah, sportRider, rsV2];

// Projects hold functions/typed arrays, so pass them by closure instead of
// (JSON-serialised) defaultProps.
const COMPONENTS = Object.fromEntries(
  PROJECTS.map((p) => [p.id, () => <Edit project={p} />]),
) as Record<string, React.FC>;

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Outro19" component={OutroPreview} durationInFrames={OUTRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="EventAkhirTahun" component={EventPromo} durationInFrames={EVENT_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="OutroTasTech" component={OutroTasTechPreview} durationInFrames={TT_OUTRO_FRAMES} fps={FPS} width={1080} height={1920} />
    {PROJECTS.map((p) => (
      <Composition
        key={p.id}
        id={p.id}
        component={COMPONENTS[p.id]}
        durationInFrames={projectFrames(p)}
        fps={FPS}
        width={1080}
        height={1920}
      />
    ))}
  </>
);
