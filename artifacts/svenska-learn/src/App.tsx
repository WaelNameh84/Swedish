import { useEffect, useState, type ComponentType, type FormEvent } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import Home from '@/pages/Home';
import WelcomePage from '@/pages/WelcomePage';
import ConversationsPage from '@/pages/ConversationsPage';
import ChatPage from '@/pages/ChatPage';
import LessonsPage from '@/pages/LessonsPage';
import LessonDetailPage from '@/pages/LessonDetailPage';
import DictionaryPage from '@/pages/DictionaryPage';
import VerbsPage from '@/pages/VerbsPage';
import PronounsPage from '@/pages/PronounsPage';
import AiTeacherHubPage from '@/pages/AiTeacherHubPage';
import AiToolPage from '@/pages/AiToolPage';
import PronunciationPage from '@/pages/PronunciationPage';
import AudioLearningHubPage from '@/pages/AudioLearningHubPage';
import RadioPage from '@/pages/audio/RadioPage';
import SleepModePage from '@/pages/audio/SleepModePage';
import RepeatPracticePage from '@/pages/audio/RepeatPracticePage';
import AudioSpeedPage from '@/pages/audio/AudioSpeedPage';
import AutoTranslatePage from '@/pages/audio/AutoTranslatePage';
import BackgroundPlaybackPage from '@/pages/audio/BackgroundPlaybackPage';
import OfflineDownloadPage from '@/pages/audio/OfflineDownloadPage';
import PronunciationHubPage from '@/pages/PronunciationHubPage';
import RecordVoicePage from '@/pages/pronunciation/RecordVoicePage';
import ComparePronunciationPage from '@/pages/pronunciation/ComparePronunciationPage';
import AIEvaluationPage from '@/pages/pronunciation/AIEvaluationPage';
import ErrorCorrectionPage from '@/pages/pronunciation/ErrorCorrectionPage';
import ArticulationPointsPage from '@/pages/pronunciation/ArticulationPointsPage';
import PronunciationExercisesPage from '@/pages/pronunciation/PronunciationExercisesPage';
import GamesHubPage from '@/pages/GamesHubPage';
import WordOrderGame from '@/pages/games/WordOrderGame';
import MultipleChoiceGame from '@/pages/games/MultipleChoiceGame';
import FlashcardsGame from '@/pages/games/FlashcardsGame';
import MissingWordGame from '@/pages/games/MissingWordGame';
import SpeedChallengeGame from '@/pages/games/SpeedChallengeGame';
import PictureGame from '@/pages/games/PictureGame';
import ListeningGame from '@/pages/games/ListeningGame';
import ExamsHubPage from '@/pages/ExamsHubPage';
import ExamRunnerPage from '@/pages/exams/ExamRunnerPage';
import CertificatePage from '@/pages/exams/CertificatePage';
import PerformanceReportPage from '@/pages/exams/PerformanceReportPage';
import TranslatorHubPage from '@/pages/TranslatorHubPage';
import TextTranslatePage from '@/pages/translator/TextTranslatePage';
import VoiceTranslatePage from '@/pages/translator/VoiceTranslatePage';
import CameraTranslatePage from '@/pages/translator/CameraTranslatePage';
import ConversationModePage from '@/pages/translator/ConversationModePage';
import SettingsPage from '@/pages/SettingsPage';
import StatisticsPage from '@/pages/StatisticsPage';
import ProfilePage from '@/pages/ProfilePage';
import CommunityHubPage from '@/pages/CommunityHubPage';
import FriendsPage from '@/pages/community/FriendsPage';
import CompetitionsPage from '@/pages/community/CompetitionsPage';
import LeaderboardPage from '@/pages/community/LeaderboardPage';
import GroupsPage from '@/pages/community/GroupsPage';
import ChallengesPage from '@/pages/community/ChallengesPage';
import ShareAchievementsPage from '@/pages/community/ShareAchievementsPage';
import AdminDashboardPage from '@/pages/admin/AdminDashboardPage';
import AdminUsersPage from '@/pages/admin/AdminUsersPage';
import AdminLessonsPage from '@/pages/admin/AdminLessonsPage';
import AdminWordsPage from '@/pages/admin/AdminWordsPage';
import AdminConversationsPage from '@/pages/admin/AdminConversationsPage';
import AdminExamsPage from '@/pages/admin/AdminExamsPage';
import AdminAIPage from '@/pages/admin/AdminAIPage';
import AdminAIKeysPage from '@/pages/admin/AdminAIKeysPage';
import AdminReportsPage from '@/pages/admin/AdminReportsPage';
import AdminBackupPage from '@/pages/admin/AdminBackupPage';
import AdminLanguagesPage from '@/pages/admin/AdminLanguagesPage';
import AdminSettingsPage from '@/pages/admin/AdminSettingsPage';
import AdminContentStudioPage from '@/pages/admin/AdminContentStudioPage';
import AppSidebar from '@/components/AppSidebar';
import VoiceTranslator from '@/components/VoiceTranslator';
import { AudioSettingsProvider } from '@/lib/audioSettings';
import { Route, Switch, Router as WouterRouter } from 'wouter';

const queryClient = new QueryClient();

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
          <div><AppRoutes /></div>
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
