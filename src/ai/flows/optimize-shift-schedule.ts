'use server';

/**
 * @fileOverview A shift schedule optimization AI agent.
 *
 * - optimizeShiftSchedule - A function that handles the shift schedule optimization process.
 * - OptimizeShiftScheduleInput - The input type for the optimizeShiftSchedule function.
 * - OptimizeShiftScheduleOutput - The return type for the optimizeShiftSchedule function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeShiftScheduleInputSchema = z.object({
  numTeamMembers: z.number().describe('The number of team members.'),
  desiredCoverage: z
    .string()
    .describe(
      'The desired coverage, including the number of shifts per day and any specific coverage requirements.'
    ),
  constraints: z
    .string()
    .describe('Any additional constraints, such as maximum overtime hours or fairness considerations.'),
});
export type OptimizeShiftScheduleInput = z.infer<typeof OptimizeShiftScheduleInputSchema>;

const OptimizeShiftScheduleOutputSchema = z.object({
  schedule: z
    .string()
    .describe('The optimized shift schedule, including shift assignments for each team member.'),
  justification: z
    .string()
    .describe('A justification for the schedule, explaining how it meets the desired coverage and constraints.'),
});
export type OptimizeShiftScheduleOutput = z.infer<typeof OptimizeShiftScheduleOutputSchema>;

export async function optimizeShiftSchedule(input: OptimizeShiftScheduleInput): Promise<OptimizeShiftScheduleOutput> {
  return optimizeShiftScheduleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizeShiftSchedulePrompt',
  input: {schema: OptimizeShiftScheduleInputSchema},
  output: {schema: OptimizeShiftScheduleOutputSchema},
  prompt: `You are an expert in creating optimized shift schedules for security teams.

You will generate a shift schedule that meets the desired coverage while minimizing overtime and fairly distributing shifts among team members.

Use the following information to create the schedule:

Number of Team Members: {{{numTeamMembers}}}
Desired Coverage: {{{desiredCoverage}}}
Constraints: {{{constraints}}}`,
});

const optimizeShiftScheduleFlow = ai.defineFlow(
  {
    name: 'optimizeShiftScheduleFlow',
    inputSchema: OptimizeShiftScheduleInputSchema,
    outputSchema: OptimizeShiftScheduleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
