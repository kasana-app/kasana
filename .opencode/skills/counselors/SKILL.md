---
name: counselors
description: >-
    Get parallel second opinions from multiple AI coding agents. Activates when the user wants
    independent reviews, architecture feedback, security analysis, performance audits, or a sanity
    check from other AI models. Use for critical decisions, complex refactoring, or finding blind spots.
---

# Counselors — Multi-Agent Review Skill

> **⏱ Long-running command.** Counselors dispatches to multiple external AI agents in parallel, each of which may take several minutes. Total wall time is commonly **10–20+ minutes**. Consider running the dispatch command (Phase 5) in the background and monitoring progress rather than blocking your main context. You can check on results periodically and proceed to Phase 6 once the process completes. Counselors is a well-behaved long-running process: it emits periodic heartbeat lines to stdout and prints each child process PID alongside the agent name, so you can verify agents are still running.

## When to Apply

Activate this skill when:

- User requests a "second opinion" or "review from other agents"
- Critical architecture decisions need validation
- Security vulnerabilities need thorough analysis
- Performance issues require deep investigation
- Refactoring needs multiple perspectives
- User says "what do other AIs think?" or similar
- Bug hunting across large codebases
- API contract validation before release

## Available Agents

This project has 7 configured AI agents:

- **claude-opus**, **claude-sonnet**, **claude-haiku** (Claude Code variants)
- **gemini-3-pro**, **gemini-2.5-pro**, **gemini-3-flash**, **gemini-2.5-flash** (Gemini variants)

## Dispatch Modes

### 1. `counselors run` (Single-Shot Review)

Use for quick parallel reviews with a single round of feedback.

```bash
counselors run -f <prompt-file> --tools claude-opus,gemini-3-pro --json
```

### 2. `counselors loop` (Iterative Multi-Round)

Use for deeper analysis with multiple rounds where agents build on prior findings.

**Custom prompt:**

```bash
counselors loop -f <prompt-file> --tools claude-opus,gemini-3-pro --rounds 3 --json
```

**Inline prompt (auto-enhanced):**

```bash
counselors loop "find race conditions in background jobs" --tools claude-opus,gemini-3-pro --json
```

**Preset-driven:**

```bash
counselors loop --preset hotspots "authentication flow" --group smart --duration 20m --json
```

### 3. Available Presets

Run `counselors loop --list-presets` to see domain-specific workflows:

- `bug` - Bug hunting and edge case discovery
- `security` - Security vulnerability analysis
- `state` - State management and data flow review
- `regression` - Regression risk assessment
- `performance` - Performance bottleneck identification
- `hotspots` - Critical code path analysis

## Workflow Phases

### Phase 1: Context Gathering

Parse the user's request and identify relevant context:

1. **Files mentioned** - Use Glob/Grep to find referenced files
2. **Recent changes** - Run `git diff HEAD` and `git diff --staged`
3. **Related code** - Search for key terms (limit to ~5 most relevant files)

**Important:** Do NOT inline file contents. Subagents have filesystem/git access. Use `@file` references instead.

### Phase 2: Dispatch Mode Selection

1. **Default to `run`** for quick second opinions
2. **Use `loop`** for:
    - Deeper iterative analysis
    - Broad codebase hunts
    - Multi-round convergence
3. **Choose loop type:**
    - Preset loop (`--preset <name>`)
    - Custom loop (full prompt file with `-f`)
    - Inline loop (short prompt string, auto-enhanced)

### Phase 3: Agent Selection

1. **Discover agents:**

    ```bash
    counselors ls
    counselors groups ls
    ```

2. **MANDATORY: Print full agent list to user**
    - Show complete `counselors ls` output as inline text
    - Show `counselors groups ls` output if groups exist

3. **Ask user to select agents:**
    - If ≤4 agents: Use multi-select question with all agents
    - If >4 agents: Offer "All agents" + first 3 + "Other" option

4. **MANDATORY: Confirm selection before dispatch**
    - Echo exact agent list: "Dispatching to: **claude-opus**, **gemini-3-pro**"
    - Wait for user confirmation

### Phase 4: Prompt Assembly

For `run` and custom `loop` modes, assemble the prompt:

```markdown
# Review Request

## Question

[User's original request]

## Context

### Files to Review

@app/Actions/CreateHousehold.php
@app/Models/Household.php
@tests/Feature/CreateHouseholdTest.php

### Recent Changes

[Brief description - tell agents to run `git diff HEAD` themselves if needed]

### Related Code

@app/Http/Controllers/HouseholdController.php

## Instructions

You are providing an independent review. Be critical and thorough.

- Read the referenced files to understand the full context
- Analyze the question in the context provided
- Identify risks, tradeoffs, and blind spots
- Suggest alternatives if you see better approaches
- Be direct and opinionated — don't hedge
- Structure your response with clear headings
```

**Note:** For preset/inline loop modes, skip this phase — counselors handles prompt generation automatically.

### Phase 5: Dispatch

#### Mode A: `run` (single-shot)

```bash
# Create output directory and prompt file
cat <<'PROMPT' | counselors mkdir --json
[assembled prompt content]
PROMPT

# Parse JSON output to get promptFilePath, then dispatch
counselors run -f <promptFilePath> --tools claude-opus,gemini-3-pro --json
```

#### Mode B: `loop` + custom prompt

```bash
# Create prompt file same as Mode A, then:
counselors loop -f <promptFilePath> --tools claude-opus,gemini-3-pro --rounds 3 --json
```

Optional flags:

- `--rounds <N>` - Number of rounds (default: 3)
- `--duration <time>` - Max wall time (e.g. `30m`, `1h`)
- `--convergence-threshold <ratio>` - Early stop ratio (default: 0.3)

#### Mode C: `loop` + inline (auto-enhanced)

```bash
counselors loop "find XSS vulnerabilities in form handling" --tools claude-opus,gemini-3-pro --json
```

Add `--no-inline-enhancement` to skip auto-enhancement.

#### Mode D: `loop` + preset

```bash
counselors loop --preset security "authentication system" --tools claude-opus,gemini-3-pro --duration 20m --json
```

**Timing:** Use `timeout: 600000` (10 minutes) or higher. Sessions commonly take 10-20+ minutes.

### Phase 6: Read Results

1. **Parse JSON output** - Contains run manifest with status, duration, word count, output file paths
2. **Read agent responses** - From `outputFile` path in manifest
3. **Check stderr** - For failed agents, read `stderrFile` paths
4. **Skip empty reports** - Note which agents failed

#### Loop Output Structure

```
{outputDir}/
├── round-1/
│   ├── prompt.md          # Input prompt for this round
│   ├── claude-opus.md     # Each agent's output
│   ├── gemini-3-pro.md
│   └── round-notes.md     # Per-round summary (auto-generated)
├── round-2/
│   ├── prompt.md          # Includes @file refs to round-1 outputs
│   ├── claude-opus.md
│   ├── gemini-3-pro.md
│   └── round-notes.md
├── final-notes.md         # Cross-round summary (auto-generated)
└── run.json               # Structured manifest
```

Start with `final-notes.md` for overview, then drill into individual outputs.

### Phase 7: Synthesize and Present

Combine agent responses into a synthesis:

```markdown
## Counselors Review

**Agents consulted:** [agents that responded]

**Consensus:** [What most agents agree on]

**Disagreements:** [Where they differ and why]

**Key Risks:** [Risks flagged by any agent]

**Blind Spots:** [Important gaps not addressed]

**Recommendation:** [Synthesized recommendation based on all inputs]

---

Reports saved to: [output directory]
```

Be concise — individual reports are saved for deep reading.

### Phase 8: Action (Optional)

Ask user what to address. Offer top 2-3 actionable items as options. If user wants to act, plan implementation before making changes.

## Common Flags

| Flag                              | Description                                 |
| --------------------------------- | ------------------------------------------- |
| `--tools <ids>`                   | Comma-separated agent IDs                   |
| `--group <name>`                  | Use configured agent group                  |
| `-f <file>`                       | Prompt file path (skips auto-enhancement)   |
| `--rounds <N>`                    | Number of loop rounds (default: 3)          |
| `--duration <time>`               | Max wall time (`30m`, `1h`)                 |
| `--convergence-threshold <ratio>` | Early stop ratio (default: 0.3)             |
| `--discovery-tool <id>`           | Agent for prep phases (default: first tool) |
| `--no-inline-enhancement`         | Skip auto-enhancement for inline prompts    |
| `--json`                          | Structured JSON output                      |

## Error Handling

- **counselors not installed:** Tell user to run `npm install -g counselors`
- **No tools configured:** Tell user to run `counselors init`
- **Agent fails:** Note in synthesis, continue with other agents
- **All agents fail:** Report stderr errors, suggest `counselors doctor`

## Best Practices

1. **Use `@file` references** - Don't inline file contents
2. **Be specific** - Focus reviews on particular concerns or code paths
3. **Choose right mode:**
    - Quick review → `run`
    - Deep analysis → `loop`
    - Domain workflow → preset
4. **Monitor progress** - Check PIDs if run seems stuck
5. **Start with fewer agents** - 2-3 agents for faster iteration
6. **Read final-notes.md first** - Then drill into specific agent outputs
7. **Confirm agent selection** - Prevent accidental omissions

## Example Workflows

### Security Review

```bash
counselors loop --preset security "user authentication flow" \
  --tools claude-opus,gemini-3-pro \
  --duration 20m \
  --json
```

### Architecture Second Opinion

```bash
# Create prompt file first via mkdir --json
counselors run -f prompt.md \
  --tools claude-opus,claude-sonnet,gemini-3-pro \
  --json
```

### Bug Hunt

```bash
counselors loop "find race conditions in job queue processing" \
  --tools claude-opus,gemini-3-pro,gemini-2.5-pro \
  --rounds 4 \
  --json
```

### Performance Analysis

```bash
counselors loop --preset performance "database query optimization" \
  --tools claude-opus,gemini-3-pro \
  --convergence-threshold 0.2 \
  --json
```

## Integration with Kasana Project

When using counselors for this Laravel application:

- **Focus areas:** `app/Actions/`, `app/Models/`, `resources/js/`
- **Skip:** `vendor/`, `node_modules/`, `storage/`, `bootstrap/cache/`
- **Laravel-specific reviews:**
    - Eloquent relationship integrity
    - Route/controller security
    - Inertia.js data flow
    - Wayfinder route usage
    - Pest test coverage gaps
- **Reference project guidelines:** Point agents to `AGENTS.md` for context

## Troubleshooting

**Long wait times:**

- Normal for 10-20+ minutes
- Check process PIDs: `ps -p <PID>` (from counselors output)
- Monitor heartbeat lines in stdout

**Empty responses:**

- Check `stderrFile` paths in manifest
- Verify agent is configured: `counselors ls`
- Run `counselors doctor` for diagnostics

**Timeout errors:**

- Increase Bash timeout: `timeout: 1200000` (20 minutes)
- Reduce number of agents
- Use shorter prompts or more focused scope

**JSON parsing fails:**

- Ensure `--json` flag is present
- Check for errors in stderr before JSON output
- Verify command completed successfully
