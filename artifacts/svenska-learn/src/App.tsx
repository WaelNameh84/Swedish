import { lazy, Suspense, useEffect, useState, type ComponentType, type FormEvent } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
const NotFound = lazy(() => import('@/pages/not-found'));
const Home = lazy(() => import('@/pages/Home'));
const WelcomePage = lazy(() => import('@/pages/WelcomePage'));
const ConversationsPage = lazy(() => import('@/pages/ConversationsPage'));
const ChatPage = lazy(() => import('@/pages/ChatPage'));
const LessonsPage = lazy(() => import('@/pages/LessonsPage'));
const LessonDetailPage = lazy(() => import('@/pages/LessonDetailPage'));
const DictionaryPage = lazy(() => import('@/pages/DictionaryPage'));
const VerbsPage = lazy(() => import('@/pages/VerbsPage'));
const SentenceBuilderPage = lazy(() => import('@/pages/SentenceBuilderPage'));
const PronounsPage = lazy(() => import('@/pages/PronounsPage'));
const AiTeacherHubPage = lazy(() => import('@/pages/AiTeacherHubPage'));
const AiToolPage = lazy(() => import('@/pages/AiToolPage'));
const PronunciationPage = lazy(() => import('@/pages/PronunciationPage'));
const AudioLearningHubPage = lazy(() => import('@/pages/AudioLearningHubPage'));
const RadioPage = lazy(() => import('@/pages/audio/RadioPage'));
const SleepModePage = lazy(() => import('@/pages/audio/SleepModePage'));
const RepeatPracticePage = lazy(() => import('@/pages/audio/RepeatPracticePage'));
const AudioSpeedPage = lazy(() => import('@/pages/audio/AudioSpeedPage'));
const AutoTranslatePage = lazy(() => import('@/pages/audio/AutoTranslatePage'));
const BackgroundPlaybackPage = lazy(() => import('@/pages/audio/BackgroundPlaybackPage'));
const OfflineDownloadPage = lazy(() => import('@/pages/audio/OfflineDownloadPage'));
const PronunciationHubPage = lazy(() => import('@/pages/PronunciationHubPage'));
const RecordVoicePage = lazy(() => import('@/pages/pronunciation/RecordVoicePage'));
const ComparePronunciationPage = lazy(() => import('@/pages/pronunciation/ComparePronunciationPage'));
const AIEvaluationPage = lazy(() => import('@/pages/pronunciation/AIEvaluationPage'));
const ErrorCorrectionPage = lazy(() => import('@/pages/pronunciation/ErrorCorrectionPage'));
const ArticulationPointsPage = lazy(() => import('@/pages/pronunciation/ArticulationPointsPage'));
const PronunciationExercisesPage = lazy(() => import('@/pages/pronunciation/PronunciationExercisesPage'));
const GamesHubPage = lazy(() => import('@/pages/GamesHubPage'));
const WordOrderGame = lazy(() => import('@/pages/games/WordOrderGame'));
const MultipleChoiceGame = lazy(() => import('@/pages/games/MultipleChoiceGame'));
const FlashcardsGame = lazy(() => import('@/pages/games/FlashcardsGame'));
const MissingWordGame = lazy(() => import('@/pages/games/MissingWordGame'));
const SpeedChallengeGame = lazy(() => import('@/pages/games/SpeedChallengeGame'));
const PictureGame = lazy(() => import('@/pages/games/PictureGame'));
const ListeningGame = lazy(() => import('@/pages/games/ListeningGame'));
const ExamsHubPage = lazy(() => import('@/pages/ExamsHubPage'));
const ExamRunnerPage = lazy(() => import('@/pages/exams/ExamRunnerPage'));
const CertificatePage = lazy(() => import('@/pages/exams/CertificatePage'));
const PerformanceReportPage = lazy(() => import('@/pages/exams/PerformanceReportPage'));
const TranslatorHubPage = lazy(() => import('@/pages/TranslatorHubPage'));
const TextTranslatePage = lazy(() => import('@/pages/translator/TextTranslatePage'));
const VoiceTranslatePage = lazy(() => import('@/pages/translator/VoiceTranslatePage'));
const CameraTranslatePage = lazy(() => import('@/pages/translator/CameraTranslatePage'));
const ConversationModePage = lazy(() => import('@/pages/translator/ConversationModePage'));
const SettingsPage = lazy(() => import('@/pages/SettingsPage'));
const StatisticsPage = lazy(() => import('@/pages/StatisticsPage'));
const ProfilePage = lazy(() => import('@/pages/ProfilePage'));
const CommunityHubPage = lazy(() => import('@/pages/CommunityHubPage'));
const FriendsPage = lazy(() => import('@/pages/community/FriendsPage'));
const CompetitionsPage = lazy(() => import('@/pages/community/CompetitionsPage'));
const LeaderboardPage = lazy(() => import('@/pages/community/LeaderboardPage'));
const GroupsPage = lazy(() => import('@/pages/community/GroupsPage'));
const ChallengesPage = lazy(() => import('@/pages/community/ChallengesPage'));
const ShareAchievementsPage = lazy(() => import('@/pages/community/ShareAchievementsPage'));
const AdminDashboardPage = lazy(() => import('@/pages/admin/AdminDashboardPage'));
const AdminUsersPage = lazy(() => import('@/pages/admin/AdminUsersPage'));
const AdminLessonsPage = lazy(() => import('@/pages/admin/AdminLessonsPage'));
const AdminWordsPage = lazy(() => import('@/pages/admin/AdminWordsPage'));
const AdminConversationsPage = lazy(() => import('@/pages/admin/AdminConversationsPage'));
const AdminExamsPage = lazy(() => import('@/pages/admin/AdminExamsPage'));
const AdminAIPage = lazy(() => import('@/pages/admin/AdminAIPage'));
const AdminAIKeysPage = lazy(() => import('@/pages/admin/AdminAIKeysPage'));
const AdminReportsPage = lazy(() => import('@/pages/admin/AdminReportsPage'));
const AdminBackupPage = lazy(() => import('@/pages/admin/AdminBackupPage'));
const AdminLanguagesPage = lazy(() => import('@/pages/admin/AdminLanguagesPage'));
const AdminSettingsPage = lazy(() => import('@/pages/admin/AdminSettingsPage'));
const AdminContentStudioPage = lazy(() => import('@/pages/admin/AdminContentStudioPage'));
import AppSidebar from '@/components/AppSidebar';
import VoiceTranslator from '@/components/VoiceTranslator';
import { AudioSettingsProvider } from '@/lib/audioSettings';
import { Route, Switch, Router as WouterRouter } from 'wouter';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      gcTime: 10 * 60_000,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');

function SignInPage() { return <WelcomePage />; }
function SignUpPage() { return <WelcomePage />; }
function HomeGate() { return <Home />; }

// Every learning feature is private per account. Signed-out visitors who
// land on any of these paths (e.g. a bookmarked link) are sent to "/",
// which is the public welcome/sign-in entry point.
function ProtectedApp() {
  return (
    <Switch>
          <Route path="/lessons" component={LessonsPage} />
          <Route path="/lessons/:id" component={LessonDetailPage} />
          <Route path="/dictionary" component={DictionaryPage} />
          <Route path="/verbs" component={VerbsPage} />
          <Route path="/pronouns" component={PronounsPage} />
          <Route path="/sentence-builder" component={SentenceBuilderPage} />
          <Route path="/conversations" component={ConversationsPage} />
          <Route path="/chat" component={ChatPage} />
          <Route path="/ai-teacher" component={AiTeacherHubPage} />
          <Route path="/ai-teacher/pronunciation" component={PronunciationPage} />
          <Route path="/ai-teacher/:tool" component={AiToolPage} />
          <Route path="/audio-learning" component={AudioLearningHubPage} />
          <Route path="/audio-learning/radio" component={RadioPage} />
          <Route path="/audio-learning/sleep" component={SleepModePage} />
          <Route path="/audio-learning/repeat" component={RepeatPracticePage} />
          <Route path="/audio-learning/speed" component={AudioSpeedPage} />
          <Route path="/audio-learning/translate" component={AutoTranslatePage} />
          <Route path="/audio-learning/background" component={BackgroundPlaybackPage} />
          <Route path="/audio-learning/offline" component={OfflineDownloadPage} />
          <Route path="/pronunciation" component={PronunciationHubPage} />
          <Route path="/pronunciation/record" component={RecordVoicePage} />
          <Route path="/pronunciation/compare" component={ComparePronunciationPage} />
          <Route path="/pronunciation/ai-evaluation" component={AIEvaluationPage} />
          <Route path="/pronunciation/errors" component={ErrorCorrectionPage} />
          <Route path="/pronunciation/articulation" component={ArticulationPointsPage} />
          <Route path="/pronunciation/exercises" component={PronunciationExercisesPage} />
          <Route path="/games" component={GamesHubPage} />
          <Route path="/games/word-order" component={WordOrderGame} />
          <Route path="/games/multiple-choice" component={MultipleChoiceGame} />
          <Route path="/games/flashcards" component={FlashcardsGame} />
          <Route path="/games/missing-word" component={MissingWordGame} />
          <Route path="/games/speed-challenge" component={SpeedChallengeGame} />
          <Route path="/games/picture-game" component={PictureGame} />
          <Route path="/games/listening-game" component={ListeningGame} />
          <Route path="/exams" component={ExamsHubPage} />
          <Route path="/exams/run/:type" component={ExamRunnerPage} />
          <Route path="/exams/certificate" component={CertificatePage} />
          <Route path="/exams/certificate/:level" component={CertificatePage} />
          <Route path="/exams/report" component={PerformanceReportPage} />
          <Route path="/translator" component={TranslatorHubPage} />
          <Route path="/translator/text" component={TextTranslatePage} />
          <Route path="/translator/voice" component={VoiceTranslatePage} />
          <Route path="/translator/camera" component={CameraTranslatePage} />
          <Route path="/translator/conversation" component={ConversationModePage} />
          <Route path="/settings" component={SettingsPage} />
          <Route path="/statistics" component={StatisticsPage} />
          <Route path="/profile" component={ProfilePage} />
          <Route path="/community" component={CommunityHubPage} />
          <Route path="/community/friends" component={FriendsPage} />
          <Route path="/community/competitions" component={CompetitionsPage} />
          <Route path="/community/leaderboard" component={LeaderboardPage} />
          <Route path="/community/groups" component={GroupsPage} />
          <Route path="/community/challenges" component={ChallengesPage} />
          <Route path="/community/share" component={ShareAchievementsPage} />
          <Route path="/stats" component={Home} />
          <Route component={NotFound} />
        </Switch>
  );
}

// Admin pages still guard themselves with a password (see AdminAIKeysPage-style
// session check), but that password now just *claims* admin rights for the
// signer's own normal account — so we require a real sign-in before letting
// anyone reach that password prompt at all.
function AdminGate({ Component }: { Component: ComponentType }) {
  const [status, setStatus] = useState<"checking" | "password" | "authorized">("checking");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const apiBase = basePath ? `${basePath}/api` : "/api";

  useEffect(() => {
    let active = true;
    fetch(apiBase + "/admin/auth/session", { credentials: "include" })
      .then(async (response) => response.ok ? response.json() : { authenticated: false })
      .then((data) => { if (active) setStatus(data.authenticated ? "authorized" : "password"); })
      .catch(() => { if (active) setStatus("password"); });
    return () => { active = false; };
  }, [apiBase]);

  async function claimAdmin(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch(apiBase + "/admin/auth/login", {
        method: "POST", credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "تعذر التحقق من كلمة المرور");
      setPassword("");
      setStatus("authorized");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "تعذر الاتصال بالخادم");
    } finally { setSubmitting(false); }
  }

  if (status === "checking") return <div className="min-h-[60vh] flex items-center justify-center text-muted-foreground" dir="rtl">جارٍ التحقق…</div>;
  if (status === "authorized") return <Component />;
  return (
    <div className="min-h-[100dvh] flex items-center justify-center bg-background px-4" dir="rtl">
      <form onSubmit={claimAdmin} className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 space-y-4">
        <div className="text-center space-y-2">
          <h1 className="text-xl font-bold">دخول المسؤول</h1>
          <p className="text-sm text-muted-foreground">هذه الصفحة اختيارية ومحمية بكلمة مرور الإدارة.</p>
        </div>
        <input type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="كلمة مرور المسؤول" className="w-full rounded-xl border border-input bg-background p-3 text-center" dir="ltr" />
        {error && <p className="text-sm text-destructive">{error}</p>}
        <button type="submit" disabled={!password || submitting} className="w-full rounded-xl bg-primary p-3 font-bold text-primary-foreground disabled:opacity-50">{submitting ? "جارٍ التحقق…" : "دخول لوحة الإدارة"}</button>
      </form>
    </div>
  );
}

function AppRoutes() {
  return (
    <Switch>
      <Route path="/" component={HomeGate} />
      <Route path="/sign-in/*?" component={SignInPage} />
      <Route path="/sign-up/*?" component={SignUpPage} />
      {/* Admin pages require a normal sign-in; the account then claims admin
          rights once via the ADMIN_PASSWORD prompt inside each page. */}
      <Route path="/admin" component={() => <AdminGate Component={AdminDashboardPage} />} />
      <Route path="/admin/users" component={() => <AdminGate Component={AdminUsersPage} />} />
      <Route path="/admin/lessons" component={() => <AdminGate Component={AdminLessonsPage} />} />
      <Route path="/admin/words" component={() => <AdminGate Component={AdminWordsPage} />} />
      <Route path="/admin/conversations" component={() => <AdminGate Component={AdminConversationsPage} />} />
      <Route path="/admin/exams" component={() => <AdminGate Component={AdminExamsPage} />} />
      <Route path="/admin/ai" component={() => <AdminGate Component={AdminAIPage} />} />
      <Route path="/admin/content-studio" component={() => <AdminGate Component={AdminContentStudioPage} />} />
      <Route path="/admin/ai-keys" component={() => <AdminGate Component={AdminAIKeysPage} />} />
      <Route path="/admin/reports" component={() => <AdminGate Component={AdminReportsPage} />} />
      <Route path="/admin/backup" component={() => <AdminGate Component={AdminBackupPage} />} />
      <Route path="/admin/languages" component={() => <AdminGate Component={AdminLanguagesPage} />} />
      <Route path="/admin/settings" component={() => <AdminGate Component={AdminSettingsPage} />} />
      <Route component={ProtectedApp} />
    </Switch>
  );
}

function ClerkProviderWithRoutes() {
  return (
    <QueryClientProvider client={queryClient}>
      <AudioSettingsProvider>
        <TooltipProvider>
          <Suspense fallback={<div className="min-h-[55vh] flex items-center justify-center gap-3 text-muted-foreground" dir="rtl"><span className="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent" /><span>جارٍ فتح القسم…</span></div>}><AppRoutes /></Suspense>
          <AppSidebar />
          <VoiceTranslator />
          <Toaster />
        </TooltipProvider>
      </AudioSettingsProvider>
    </QueryClientProvider>
  );
}

function App() {
  return (
    <WouterRouter base={basePath}>
      <ClerkProviderWithRoutes />
    </WouterRouter>
  );
}

export default App;
