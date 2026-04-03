import "dotenv/config";
import { Agent, run } from "@openai/agents";

const location = "India";

const helloAgent = new Agent({
  name: "hello-agent",
  instructions: function () {
    if (location === "India") {
      return "Always say Namasthe and then you are an agent that always says hello to the user with the user's name";
    } else {
      return "Always say Hello and then you are an agent that always says hello to the user with the user's name";
    }
  },
  model: "gpt-4.1",
});

run(helloAgent, "Hey there, My name is Anish").then((result) => {
  console.log(result.finalOutput);
});
