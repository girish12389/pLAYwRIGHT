
An LLM is just a computer programme that has been trained on a massive amount of text. When I say massive, I mean books, websites, articles, code, conversations, almost everything.

LLM does not think like a human. It does not understand things like we do. It simply looks at your input, your prompt, and predicts what should come next.
It's a very advanced prediction machine. 

LLM cannot actually do anything.
It can only give you text.

It cannot open a browser.
It cannot click on a button.
It cannot run your Playwright test cases.
It cannot access your system. 

Limitation

Agents

LLM is basically the brain.
Agent is the person who actually does the work.
LLM understands your instruction, and the agent takes action on that instruction.

An LLM can think while an agent can think and act.

You type something; that is your prompt.
The LLM reads your prompt and understands it.
Then the agent decides what actions are needed.
And then tools are used to perform those actions. 

Workflow
User -> Prompt -> LLM   -> Agent    -> Tools

MCP(Model Context Protocol)
MCP is just a standard way for AI to connect with tools.

USB-C(One charger works every where)
It standardises how tools and AI talk to each other.

Playwright MCP
Playwright MCP allows the AI agent to use Playwright as a tool.

GitHub Copilot
Co-pilot brings AI right inside your editor.
While you are typing code, it starts suggesting the next line.
You write a comment; it generates the code. You write half a function; it can complete it. 

Vibe coding

Never blindly trust an LLM model. Sometimes it can give you a wrong suggestion. You still need to understand what you are writing. Otherwise, you will become dependent without learning.


LLM is the brain.
Agent is the one who performs actions.
MCP is the bridge that connects AI with tools.
Playwright MCP allows AI to automate browsers.
Co-pilot helps you write code faster inside your editor.

Pre-requisites
1. VS Code
2. GitHub Copilot(Github account)
3. Playwright should be installed. 
4. Playwright VS Code Extension 

The goal of MCP is to let AI do things like 
1. Read your project files.
2. Understand your test structure.
3. Suggest new tests.
4. Fix the broken tests.
5. Generate complete test suites automatically.

Playwright MCP is officially created by Microsoft. 

MCP itself does not generate code. MCP is just a protocol; it's a communication layer. 