# SVEA — Product Direction and Implementation Plan

## Product goal

Build a polished, friendly Swedish-learning product for Arabic-speaking learners. The experience must feel cohesive and simple rather than exposing a large collection of disconnected tools.

## Product principles

1. **Story first:** teach through short, recurring 3D animated characters and real-life scenarios. Each scene has Swedish dialogue, Arabic translation, optional pronunciation support, replay, and tappable vocabulary.
2. **Connected learning data:** words, verbs, pronouns, grammar notes, and conversation lines should link to one another so a learner can move from a scene to a word or verb detail and back.
3. **Arabic-first clarity:** Arabic explanations and RTL layout, with Swedish examples kept readable and selectable.
4. **Progressive depth:** keep the default learner journey simple; expose advanced filters and grammar details only when needed.
5. **Content integrity:** do not label a dataset "complete" unless its coverage has been measured and validated. Preserve provenance and review irregular forms and example translations.
6. **Mobile-first:** optimize for iPhone Safari/PWA, then desktop.

## Existing repository assets worth reusing

- React + TypeScript + Vite frontend in `artifacts/svenska-learn`.
- Express API in `artifacts/api-server`.
- Drizzle/PostgreSQL schemas in `lib/db`.
- Existing pages for conversations, dictionary, verbs, lessons, pronunciation, chat, games, and progress.
- Existing API routes for conversations, dictionary, verbs, translation, lessons, pronunciation, and progress.
- Existing seed scripts for lessons, dictionary, verbs, and conversations.
- Existing Render Blueprint and PWA dependency/configuration.

## Verified gaps from source inspection

- Conversation content currently stores per-line still-image URLs; the conversation UI uses browser speech synthesis. The current schema/API do not yet define a dedicated animated-scene video asset or character continuity model.
- The current verb seed files contain about 174 verb records by source-entry inspection, not a complete Swedish verb inventory.
- The dictionary seed file contains about 130 word entries by source-entry inspection; this is a starter dataset, not a comprehensive Arabic–Swedish dictionary.
- The repository has no dedicated pronouns table/page in the inspected schema and page inventory.
- The app currently requires a Clerk publishable key at startup, so a no-secret local preview/development path needs to be checked before calling the app easy to launch.
- Repository source inspection does not prove that the current Render deployment, database migrations, or all seed jobs are healthy; those require a real build/deploy/runtime verification.

## Planned information architecture

- Home: continue learning, daily target, resume story, simple shortcuts.
- Stories & conversations: scenario library, recurring characters, scene player, dialogue bubbles, Swedish/Arabic subtitles, playback speed, repeat line, vocabulary tap, comprehension check.
- Verbs: searchable verb index, all validated forms, examples for each form, group/irregular classification, usage notes, related story sentences.
- Pronouns: personal subject/object, possessive, reflexive, demonstrative, interrogative, relative and indefinite pronouns, each with usage examples.
- Dictionary: bidirectional Arabic ↔ Swedish search, phrases, morphology, word class, en/ett, plural/definite forms, examples, pronunciation, favorites.
- Grammar: concise visual explanations linked to relevant verbs, pronouns, and scenes.
- Practice: short listening, sentence building, recall, and spaced review.
- Progress: level, completed scenes, saved words, and weak areas.

## Cinematic scene requirements

- Support a real video asset per scene, with poster image fallback.
- Preserve character identity across scenes through explicit character IDs and metadata.
- Store subtitle/dialogue timing so captions track the spoken line.
- Keep text dialogue usable when video is unavailable or bandwidth is limited.
- Do not use a static image or CSS motion and describe it as a generated 3D animation.

## Delivery sequence

1. Audit and stabilize the existing app, route map, auth behavior, schema, seeds, and build.
2. Establish the shared visual system and simplify navigation.
3. Upgrade the conversation experience to a scene-first player with timed bilingual dialogue and media fallbacks.
4. Add a validated pronouns module and connect it to examples and practice.
5. Expand and validate verb and dictionary datasets with explicit source/provenance and coverage reports.
6. Add real 3D animated scenes as assets become available; avoid placeholder claims.
7. Run typecheck, production build, seed/migration checks, and deploy verification before declaring a milestone complete.

## Acceptance criteria

- No broken routes or dead controls.
- Arabic RTL and Swedish text render correctly on mobile and desktop.
- Search works in both language directions.
- Every displayed verb form has an example and Arabic meaning.
- Pronoun categories are complete for the supported curriculum and examples are checked.
- Conversation dialogue can be read, heard, replayed, and studied without requiring video.
- Video scenes use timed subtitles and retain a useful poster/text fallback.
- Build and runtime checks are reported separately; untested behavior is never described as verified.
