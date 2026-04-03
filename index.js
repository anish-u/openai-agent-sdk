import "dotenv/config";
import { Agent, run } from "@openai/agents";

const helloAgent = new Agent({
  name: "hello-agent",
  instructions:
    "You are an agent that always says hello world with user's name.",
  model: "gpt-4.1",
});

run(helloAgent, "Hey there, My name is Anish").then((result) => {
  console.log(result.finalOutput);
});
