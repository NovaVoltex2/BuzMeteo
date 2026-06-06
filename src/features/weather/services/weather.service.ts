import "server-only"
import { z } from "zod"

const weatherResponseSchema = z.object({
  daily: z.array(z.object({
    date: z.string(),
    temperature: z.number(),
    condition: z.string(),
    precipitation_probability: z.number()
  }))
})

export type WeatherForecast = z.infer<typeof weatherResponseSchema>

export async function getForecast(location: string): Promise<WeatherForecast> {
  // TODO: Implement actual WeatherAI API call
  // This is a placeholder for structural demonstration
  return {
    daily: [
      { date: "2024-06-06", temperature: 24, condition: "Sunny", precipitation_probability: 0 },
      { date: "2024-06-07", temperature: 22, condition: "Partly Cloudy", precipitation_probability: 10 }
    ]
  }
}
