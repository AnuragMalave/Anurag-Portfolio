# Schaeffler AI MBD

## Part A — Quick audit

The most convincing part of this project is that feedback changed the design. The original page spent much of its first half explaining AI and engineering before it showed a choice you made.

| What I’d change | Why a recruiter would skip it |
| --- | --- |
| Merge the hero, project facts and one-minute overview. | All three introduce the same project. One sentence can establish your role, the user and the change you made. |
| Cut the illustrative persona and the generic lists of needs and opportunities. | An invented persona tells me less than the feedback about entering parameters by hand. |
| Fold the process diagram, architecture tree and agent descriptions into the interface walkthrough. | I can infer the flow from a few annotated screens. I need you to explain why a particular step earned its place. |
| Replace the six feature descriptions with four decisions. | The choice to remove typing while keeping a review step shows how you weighed speed against accuracy. |
| Remove the 42% and 37% figures and the disabled prototype invitation. | The source identifies both figures as illustrative. A recruiter could mistake them for results. The full screens are available to inspect now. |

## Part B — Final copy

### Schaeffler AI MBD

#### When is a requirement ready for code?

As a UX designer on Schaeffler’s AI MBD app, I replaced a lengthy form with a chat that asks automotive engineers for missing details before generating code.

#### Two missing numbers

At Schaeffler, engineers turn written requirements into Simulink models to test how a vehicle system should behave. Sometimes a crucial detail lives in another document or in a colleague’s head.

Take the signal in this sample requirement. The brief says to check whether it falls within a range, but leaves out both limits.

> “…within the specified boundary…”

**How could I get those two numbers** without making someone type out everything they’d already written?

#### My first version asked for too much up front

I started with a form. Giving each parameter its own field seemed like a good way to get precise inputs. The feedback was that filling everything in by hand took too long.

We switched to chat. An engineer could start with the requirement as written, then answer questions about the gaps. Here’s what that meant for those missing limits.

> “What are the exact upper and lower limits for signal validity?”
>
> — Chat Assistant, sample screen

I also gave assumptions their own heading. That’s where the engineer can check the AI’s guess about the shape of the signal.

#### Why I kept one extra click

Once we cut down on typing, I had to decide how much review to keep. In this example, the engineer picks five requirements from a list of 23 before starting the chat.

I kept a step that brings just those five rows together. It costs a click, but the engineer can spot a stray selection or add instructions without scanning the whole table again.

Look at Req-008. It’s easy to miss below two unchecked rows. In the review, it sits directly under Req-005.

#### Who decides when to generate code?

The AI can finish its analysis while an engineer is still waiting for answers. I made code generation a separate action so the engineer could decide whether to proceed.

1. **Open questions** — The analysis asks about the limits again so an engineer who skipped the question in chat can still catch it.
2. **Output choice** — An engineer might only want to plot the signal. I let them request a plot, MATLAB code or both.
3. **A way back** — I put “Back To Chat” beside “Generate Code” so the engineer can go back and supply those limits.

#### What should I check first?

Under the generated MATLAB code, the design shows a robustness score of 50%. That number alone wouldn’t tell me what might break.

I added a panel that explains the score and suggests checks, such as testing invalid inputs. For the signal example, I’d want to know what the code does with a value just outside the agreed range.

*The scores are sample values in the interface.*

#### Three open questions and a green tick

We saw accuracy improve in later iterations. I don’t have figures for that change or a time comparison with the original form.

Looking back, I made one thing too easy to miss. I gave “Completed” a bright green tick, but left the three unanswered questions in section 10 of the analysis.

| Original status | Proposed wording |
| --- | --- |
| Completed | Analysis finished with 3 open questions |

#### I’d test that label first.

I’d put the open questions beside the action and give an engineer the same incomplete brief. Before mentioning the missing limits, I’d ask them to walk me through their next move.

I’d watch for the moment they notice the gap. If they only catch it while reading the generated code, I’ve asked the question too late.

## Part C — Layout and visual notes

| Story beat | Layout and evidence |
| --- | --- |
| Hook | Pair the headline and one-sentence summary with the existing tablet mockup. The jump link takes a busy reader straight to the annotated design. |
| Context and challenge | Show the phrase from the sample brief beside a simple waveform. Question marks on the upper and lower limits explain the problem without a technical introduction. The waveform is illustrative. |
| Feedback | Use a wide comparison with the early form on the left and the follow-up question on the right. Label the form as a sketch because the original screen wasn’t available. The question comes from the chat UI. |
| Selection | Place the selection table beside the review dialog. Outline Req-008 in both. On phones, crop to the checkboxes and IDs so the comparison stays readable. |
| Final design | Give the analysis screen the full width. Number the open questions, output choices and way back. On phones, put the relevant control beside each explanation. Link to the original screen. |
| Code review | Show the robustness panel over the code, with the example score labelled as sample data. Keep the caption short. |
| Outcome | Compare the current “Completed” badge with the proposed wording. Give the proposed change a clear label so readers know its status. |
| Reflection | End with the task you would give an engineer and the behaviour you would watch for. Leave the last paragraph on its own. |

## Part D — AI-smell check

- **“The feedback was…”** The source is still anonymous. If you can identify the person’s role, use “A [ROLE] told me that entering the parameters by hand took too long.” Keep this as a paraphrase.
- **“We saw accuracy improve in later iterations.”** This is your qualitative observation. A stronger version would name what became more accurate and how you checked it. A useful pattern is “After we changed [DETAIL], we saw fewer [SPECIFIC ERRORS] when we checked [TASK].” Use only if supported.
- **“I’d test that label first.”** This is a proposed next step based on the screenshot. Keep it in the future tense unless you’ve actually tested the wording.

The sample requirement and chat question are interface text. Neither is a participant quote. The suggested status and test are editorial proposals for your review.
