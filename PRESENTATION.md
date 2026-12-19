# Our Three-Minute Demo

This is the script we use when we show StudyPilot to the judges. The aim is to show one student's
work feeding into her plan, not to click through every page.

**Before we start**

```bash
npm install
npm run dev
```

- Open the app and sign in as **maya** (PIN 1234).
- If we've been testing, go to **Settings → Data management → Reset demonstration data** so
  everything starts fresh.
- Use a laptop browser at 100% zoom, and close any pop-ups.
- If we're using the live AI, ask the assistant one question a few minutes early. The first
  answer can take over a minute while the model loads, and after that it takes a few seconds.

---

## 0:00–0:20 · Who we are and the problem

> "We're Aazan and Ayyat from Team TwinCore, and we're both in Grade 7. We built StudyPilot with
> React, TypeScript and Vite. Your data is saved in the browser, and a small Node server connects
> a live AI model, so the secret key never reaches the browser. OpenCode with DeepSeek helped us
> build the first version, and Claude Code helped us review and improve it. Everything we used
> is on our Credits page."

(The guide says we have to give our grades and tech stack at the start.)

> "Students already have lots of apps: homework apps, timers, notes, flashcards. None of them talk
> to each other. StudyPilot is one study space that looks at how you're actually doing and tells
> you what to do next."

Point at Maya's dashboard. She is a made-up Grade 8 student.

> "This isn't a timetable we typed in. The plan comes from her real science test, her quiz
> results and how much time she has today."

## 0:20–0:55 · A quiz that changes the plan

Open **Next best move → Practise this**.

> "StudyPilot noticed that Algebra is her weakest topic, so it makes a short quiz at her level.
> The questions come from templates we checked, not from a chatbot."

Answer two or three questions. Get one wrong on purpose and show the explanation.

> "The feedback is instant. The answer is checked against a real answer key, and it tells you
> why."

Finish or leave the quiz, then open **My Progress**.

> "That quiz has already changed her mastery and her plan. A topic needs at least three answers
> before it gets a score. Until then it says 'Not assessed yet'. We never call someone weak
> because of one quiz."

Point at the mastery bars and the grade estimate.

> "The grade prediction is a trend, and the app labels it as an estimate, not a promise."

## 0:55–1:25 · Work, focus and the assistant

Open **My Work**.

> "Homework, tests and exams are all in one place. Each one can have more than one reminder,
> like a week before, a day before and thirty minutes before."

Open a task to show the reminders, then open **Focus Mode** and start a short session.

> "Focus Mode is a timer that counts real study time as progress. Pop quizzes won't interrupt
> a focus session or a quiz."

Open the **AI Assistant** and ask "What does the nucleus do?"

> "When you ask a study question, the assistant looks in your own notes first, then in our
> checked question bank, then in a small library we wrote. Here it's quoting Maya's own note.
> If it can't find the answer in any of those, it says so instead of guessing. The badge at the
> top shows which engine answered."

## 1:25–1:55 · It changes with your grade

Open **Settings → Study preferences** and change Maya's grade from 8 to 3.

> "It doesn't just change colour. The menu names, text size, spacing and quiz difficulty all
> change for a younger student, and none of Maya's work is lost."

Point at **My Den / My Jobs / Play & Learn** and the bigger buttons. Change the grade back to 8.

Open **Settings → Appearance**.

> "Every profile has its own light and dark colours, twelve themes, its own fonts and options
> like bigger text and less motion."

Show one theme, or switch between light and dark.

## 1:55–2:25 · Teachers and parents

Open the avatar menu, choose **Daniel Rivera (Teacher)** and type PIN 1234.

> "Teachers get their own space: their classes, the topics the class finds hardest, and
> assignments."

Click **Assignments → New assignment**, type a title and publish it.

> "When he publishes this, it appears in each linked student's My Work, with his name and
> reminders."

Switch to **Jordan Chen (Parent)** the same way (PIN 1234).

> "Parents get a calm view of their children's work, study time and strengths. They can switch
> off the shop, leaderboard or XP to help their child focus, but they can't change the child's
> work."

Scroll to the weekly summary.

## 2:25–2:50 · Rewards, done fairly

Open **Leaderboard** (as Maya, if there's time).

> "The monthly leaderboard only counts different quizzes passed with 80% or more. You can't
> repeat the same quiz to climb, and private grades never show."

If there's time, open **Pop Quiz Settings → Preview now** to show a pop quiz.

> "Pop quizzes never punish you for skipping, and never interrupt a quiz or focus session."

Close the pop-up.

## 2:50–3:00 · Close

> "Without internet, StudyPilot's AI is a set of rules that works from real student data, and you
> can see why it picks everything. A live model can be added through our server, but the app
> always says which one answered, never shows the key, and says AI can make mistakes. If it
> doesn't know something, it tells you. Thank you."

---

## If something goes wrong

- **The live AI isn't set up:** "This is the offline engine. The badge at the top of the
  assistant shows which one is answering."
- **The live AI is slow:** wait a moment. If it times out, the offline engine answers and the app
  says so.
- **A pop quiz doesn't appear:** open **Pop Quiz Settings → Preview now**.
- **The quiz runs out of questions:** the question bank is a fixed, checked set, and the preview
  shows how many questions it has.
- **The demo data has changed:** **Reset demonstration data** puts the sample data back.

## Things we never say

- That the live AI is running when the badge says offline.
- That reminders work after the browser is closed.
- That the demo profiles are real people.
- That one of us built a part we can't explain.
