import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

// Define the response structure
interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rest: string;
  note: string;
}

interface WorkoutDay {
  day: string;
  exercises: Exercise[];
}

interface DietPlan {
  breakfast: string;
  lunch: string;
  dinner: string;
  snacks: string;
  calories: string;
  macros: {
    protein: string;
    carbs: string;
    fat: string;
  };
}

interface FitnessPlanResponse {
  workoutPlan: {
    days: WorkoutDay[];
  };
  dietPlan: DietPlan;
  tips: string[];
  motivation: string;
}

export async function POST(request: NextRequest) {
  try {
    const userProfile = await request.json();

    // Validate required fields
    if (!userProfile.name || !userProfile.age || !userProfile.goal) {
      return NextResponse.json(
        { error: 'Missing required user profile fields' },
        { status: 400 }
      );
    }

    // Check if API key is configured
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OpenAI API key not configured. Please add OPENAI_API_KEY to your .env.local file' },
        { status: 500 }
      );
    }

    // Build the AI prompt with user data
    const prompt = buildFitnessPrompt(userProfile);

    // Call OpenAI API with JSON mode
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini', // Using gpt-4o-mini for cost efficiency (alternatives: gpt-4o, gpt-3.5-turbo)
      messages: [
        {
          role: 'system',
          content: 'You are a certified fitness trainer and nutritionist AI. Generate personalized, safe, and effective fitness plans in strict JSON format.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      response_format: { type: 'json_object' },
      temperature: 0.8,
      max_tokens: 3000,
    });

    // Parse the AI response
    const aiResponse = completion.choices[0].message.content;
    if (!aiResponse) {
      throw new Error('No response from AI');
    }

    const fitnessPlan: FitnessPlanResponse = JSON.parse(aiResponse);

    // Validate the response structure
    if (!fitnessPlan.workoutPlan || !fitnessPlan.dietPlan) {
      throw new Error('Invalid AI response structure');
    }

    // Return the structured plan
    return NextResponse.json({
      success: true,
      plan: fitnessPlan,
      generatedAt: new Date().toISOString(),
    });

  } catch (error: any) {
    console.error('Error generating fitness plan:', error);

    return NextResponse.json(
      {
        error: 'Failed to generate fitness plan',
        details: error.message
      },
      { status: 500 }
    );
  }
}

// Calculate accurate TDEE and target calories
function calculateTargetCalories(userProfile: any): { tdee: number; target: number; protein: number; carbs: number; fat: number } {
  // Calculate BMR using Mifflin-St Jeor Equation
  let bmr: number;
  if (userProfile.gender === 'male') {
    bmr = (10 * userProfile.weight) + (6.25 * userProfile.height) - (5 * userProfile.age) + 5;
  } else {
    bmr = (10 * userProfile.weight) + (6.25 * userProfile.height) - (5 * userProfile.age) - 161;
  }

  // Activity multiplier based on workout days
  const activityMultipliers: Record<number, number> = {
    1: 1.2,   // Sedentary
    2: 1.375, // Lightly active
    3: 1.55,  // Moderately active
    4: 1.725, // Very active
    5: 1.725,
    6: 1.9,   // Extra active
    7: 1.9
  };

  const activityLevel = activityMultipliers[userProfile.workoutDaysPerWeek] || 1.55;
  const tdee = Math.round(bmr * activityLevel);

  // Adjust for goal
  let target: number;
  switch (userProfile.goal) {
    case 'weight_loss':
      target = Math.round(tdee - 500); // 500 cal deficit for ~0.5kg/week loss
      break;
    case 'muscle_gain':
      target = Math.round(tdee + 300); // 300 cal surplus for lean gains
      break;
    default:
      target = tdee; // Maintenance
  }

  // Calculate macros
  const proteinGrams = Math.round(userProfile.weight * 2.0); // 2g per kg for active individuals
  const proteinCals = proteinGrams * 4;

  const fatGrams = Math.round((target * 0.25) / 9); // 25% of calories from fat
  const fatCals = fatGrams * 9;

  const carbGrams = Math.round((target - proteinCals - fatCals) / 4); // Remaining from carbs

  return {
    tdee,
    target,
    protein: proteinGrams,
    carbs: carbGrams,
    fat: fatGrams
  };
}

function buildFitnessPrompt(userProfile: any): string {
  const calories = calculateTargetCalories(userProfile);

  const goalDescriptions: Record<string, string> = {
    weight_loss: 'lose weight and burn fat',
    muscle_gain: 'build muscle mass and size',
    general_fitness: 'improve overall health and fitness',
    strength: 'increase strength and power',
    endurance: 'boost cardiovascular endurance and stamina'
  };

  const locationEquipment: Record<string, string> = {
    home: 'bodyweight exercises and minimal equipment (dumbbells, resistance bands)',
    gym: 'full gym equipment including barbells, machines, and free weights',
    outdoor: 'outdoor exercises, running, and bodyweight movements',
    hybrid: 'mix of gym equipment and home/outdoor exercises'
  };

  return `You are a certified fitness trainer AI.
Generate a personalized fitness workout + diet plan.

User Details:
- Name: ${userProfile.name}
- Age: ${userProfile.age}
- Gender: ${userProfile.gender}
- Weight: ${userProfile.weight}kg
- Height: ${userProfile.height}cm
- Fitness Level: ${userProfile.fitnessLevel}
- Primary Goal: ${goalDescriptions[userProfile.goal] || userProfile.goal}
- Workout Location: ${userProfile.workoutLocation}
- Available Equipment: ${locationEquipment[userProfile.workoutLocation] || 'standard equipment'}
- Diet Preference: ${userProfile.dietPreference}
- Workout Days Per Week: ${userProfile.workoutDaysPerWeek}
- Workout Duration: ${userProfile.workoutDuration} minutes
${userProfile.sleepHours ? `- Sleep Hours: ${userProfile.sleepHours} hours` : ''}
${userProfile.stressLevel ? `- Stress Level: ${userProfile.stressLevel}` : ''}
${userProfile.injuries ? `- Injuries/Limitations: ${userProfile.injuries}` : ''}
${userProfile.medications ? `- Medications/Conditions: ${userProfile.medications}` : ''}
${userProfile.waterIntake ? `- Daily Water Intake: ${userProfile.waterIntake} glasses` : ''}

IMPORTANT INSTRUCTIONS:
1. Create a ${userProfile.workoutDaysPerWeek}-day workout plan suitable for ${userProfile.fitnessLevel} level
2. Each workout should fit within ${userProfile.workoutDuration} minutes
3. Use ${locationEquipment[userProfile.workoutLocation]} only
4. Follow ${userProfile.dietPreference} dietary restrictions strictly
5. ${userProfile.injuries ? `CRITICAL: Avoid exercises that could aggravate: ${userProfile.injuries}. Provide modifications.` : 'Ensure all exercises are safe and appropriate for the user.'}
6. ${userProfile.medications ? `IMPORTANT: Consider medical conditions: ${userProfile.medications}. Adjust intensity accordingly.` : ''}
7. ${userProfile.stressLevel === 'high' ? 'Include stress-reducing exercises like yoga or stretching.' : ''}
8. ${userProfile.sleepHours && userProfile.sleepHours < 7 ? 'Recommend lighter workouts due to insufficient sleep recovery.' : ''}
9. Provide realistic, safe, and effective exercises with proper form cues
10. Include appropriate rest periods (60-90s for strength, 30-45s for hypertrophy)
11. For diet plan: Give each meal a SPECIFIC, APPETIZING NAME and detailed portions
12. CALORIE REQUIREMENTS FOR THIS USER:
    - Calculated TDEE (maintenance): ${calories.tdee} kcal
    - Target Daily Calories: ${calories.target} kcal
    - Required Protein: ${calories.protein}g (${userProfile.weight}kg × 2g/kg)
    - Required Carbs: ${calories.carbs}g
    - Required Fat: ${calories.fat}g
13. Distribute calories across meals:
    - Breakfast: ${Math.round(calories.target * 0.25)} kcal (25%)
    - Lunch: ${Math.round(calories.target * 0.30)} kcal (30%)
    - Dinner: ${Math.round(calories.target * 0.35)} kcal (35%)
    - Snacks: ${Math.round(calories.target * 0.10)} kcal (10%)
14. Ensure meal portions are realistic and match the calculated calories EXACTLY

Output STRICT JSON ONLY in this exact format (use calculated values for calories):
{
  "workoutPlan": {
    "days": [
      {
        "day": "Day 1 - Chest & Triceps",
        "exercises": [
          {
            "name": "Barbell Bench Press",
            "sets": 4,
            "reps": "10-12",
            "rest": "60s",
            "note": "Keep your back flat and feet planted"
          },
          {
            "name": "Incline Dumbbell Press",
            "sets": 3,
            "reps": "12-15",
            "rest": "45s",
            "note": "Control the weight on the way down"
          }
        ]
      }
    ]
  },
  "dietPlan": {
    "breakfast": {
      "name": "Protein Oatmeal Bowl with Berries",
      "description": "80g oats, 1 scoop whey protein, 100g mixed berries, 15g almonds, 1 tbsp honey",
      "calories": "${Math.round(calories.target * 0.25)}"
    },
    "lunch": {
      "name": "Grilled Chicken Quinoa Power Bowl",
      "description": "150g grilled chicken breast, 100g cooked quinoa, mixed greens, 1/2 avocado, olive oil dressing",
      "calories": "${Math.round(calories.target * 0.30)}"
    },
    "dinner": {
      "name": "Baked Salmon with Sweet Potato",
      "description": "200g baked salmon fillet, 200g sweet potato, 150g steamed broccoli, 1 tbsp olive oil",
      "calories": "${Math.round(calories.target * 0.35)}"
    },
    "snacks": {
      "name": "Protein Shake & Almonds",
      "description": "1 scoop protein powder, 250ml almond milk, 1 banana, 20g almonds",
      "calories": "${Math.round(calories.target * 0.10)}"
    },
    "calories": "${calories.target}",
    "macros": {
      "protein": "${calories.protein}",
      "carbs": "${calories.carbs}",
      "fat": "${calories.fat}"
    }
  },
  "tips": [
    "Stay hydrated - drink at least 8 glasses of water daily",
    "Warm up for 5-10 minutes before each workout",
    "Focus on progressive overload - gradually increase weight or reps",
    "Get 7-9 hours of quality sleep for recovery",
    "Track your progress weekly to stay motivated"
  ],
  "motivation": "Your body can stand almost anything. It's your mind you have to convince. Stay consistent and the results will follow!"
}

Generate the complete plan now in strict JSON format:`;
}

// Allow CORS if needed
export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
