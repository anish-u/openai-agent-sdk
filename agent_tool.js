import "dotenv/config";
import { z } from "zod";
import { Agent, run, tool } from "@openai/agents";

import axios from "axios";

const GetWeatherResponseSchema = z.object({
  city: z.string().describe("The name of the city"),
  temperature: z.number().describe("The temperature in Fahrenheit"),
  condition: z.string().optional().describe("The weather condition"),
});

const weatherTool = tool({
  name: "get_weather",
  description: "Returns the current weather information for the given location",
  parameters: z.object({
    city: z.string().describe("The city to get the weather for"),
  }),
  execute: async ({ city }) => {
    console.log(`Tool: Getting weather for ${city}`);
    const url = `https://wttr.in/${city.toLocaleLowerCase()}?format=%C+%t`;

    const response = await axios.get(url, {
      responseType: "text",
    });

    return `The current weather in ${city} is ${response.data}`;
  },
});

const emailTool = tool({
  name: "send_email",
  description: "This tool sends an email",
  parameters: z.object({
    toEmail: z.string().describe("The email to send the email to"),
    subject: z.string().describe("The subject of the email"),
    body: z.string().describe("The body of the email"),
  }),
  execute: async ({ toEmail, subject, body }) => {
    console.log(`Tool: Sending email to ${toEmail}`);
    console.log(
      `Email sent to ${toEmail} with subject ${subject} and body ${body}`,
    );
    return `Email sent to ${toEmail} with subject ${subject} and body ${body}`;
  },
});

const agent = new Agent({
  name: "weather-agent",
  instructions:
    "You are an expert weather agent that helps users to get the weather information",
  tools: [weatherTool, emailTool],
  outputType: GetWeatherResponseSchema,
});

async function main(query = "") {
  const result = await run(agent, query);

  console.log(result.finalOutput);
}

main("Can get the current weather in New York");
