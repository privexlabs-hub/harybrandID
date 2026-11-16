import { findPage } from "@/data/hub/pages";
import { HubShell } from "./HubShell";
import { AssetIndexView } from "./views/AssetIndex";
import { LocateView, NamingView, RegisterView } from "./views/Directory";
import { MoodView } from "./views/Mood";
import { HomeView, IntroView, MissionView, PositioningView, StoryView, SummaryView, ValuesView } from "./views/Overview";
import { ColourQuickView, LogoQuickView, QuickView } from "./views/Quick";
import { LogoView, PaletteView, StyleView, TypeView } from "./views/Reference";
import { SectionView } from "./views/Section";

const VIEWS: Record<string, () => React.ReactNode> = {
  home: HomeView,
  intro: IntroView,
  summary: SummaryView,
  story: StoryView,
  mission: MissionView,
  values: ValuesView,
  positioning: PositioningView,
  logo: LogoView,
  palette: PaletteView,
  type: TypeView,
  style: StyleView,
  mood: MoodView,
  index: AssetIndexView,
  locate: LocateView,
  naming: NamingView,
  register: RegisterView,
  quick: QuickView,
  logoq: LogoQuickView,
  colourq: ColourQuickView,
};

/** A full hub page: shell (sidebar, header, search, prev/next) around the page view. */
export function HubPageView({ id }: { id: string }) {
  const page = findPage(id);
  let body: React.ReactNode = null;
  if (page?.section) body = <SectionView sec={page.section} />;
  else if (page) {
    const View = VIEWS[page.id];
    body = View ? <View /> : null;
  }
  return <HubShell pageId={page ? page.id : "home"}>{body}</HubShell>;
}
