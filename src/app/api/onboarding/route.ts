import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const supabase = createServerClient();

    const {
      userId, name, email,
      weight, height, goal_weight, age, gender,
      primary_goal, timeline, motivation,
      activity_level, sleep_hours, stress_level, work_schedule,
      dietary_restrictions, food_allergies, favorite_foods, disliked_foods, water_intake,
      health_conditions, medications, previous_diets, symptoms,
      expectations, questions, how_heard,
    } = body;

    // Upsert patient profile
    const { data: profile, error } = await supabase
      .from("patient_profiles")
      .upsert({
        user_id: userId,
        weight: parseFloat(weight),
        height: parseFloat(height),
        goal_weight: parseFloat(goal_weight),
        age: parseInt(age),
        goal: primary_goal,
        dietary_restrictions,
        health_conditions,
        medications,
        food_allergies,
        favorite_foods,
        disliked_foods,
        water_intake,
        activity_level,
        sleep_hours: parseInt(sleep_hours),
        stress_level: parseInt(stress_level),
        work_schedule,
        primary_goal,
        timeline,
        motivation,
        expectations,
        questions,
        how_heard,
        symptoms,
        previous_diets,
        onboarding_completed: true,
      })
      .select()
      .single();

    if (error) throw error;

    // Create initial weight log
    if (weight) {
      await supabase.from("weight_logs").insert({
        patient_id: profile.id,
        weight: parseFloat(weight),
        note: "Peso inicial no cadastro",
      });
    }

    // Initialize streak
    await supabase
      .from("streaks")
      .upsert({ patient_id: profile.id, current_streak: 0, longest_streak: 0 });

    // Notify team via email
    await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/emails/send`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "new_patient",
        to: "equipe@projetodecole.com.br",
        data: { name, email, weight, goal_weight, plan: "premium" },
      }),
    });

    // Give first login achievement XP
    await supabase.from("achievements").insert({
      patient_id: profile.id,
      type: "first_login",
      title: "Primeira Missão Completa!",
      description: "Preencheu o formulário de avaliação",
      icon: "🎯",
      xp_reward: 50,
    });

    await supabase.from("xp_logs").insert({
      patient_id: profile.id,
      amount: 50,
      reason: "Formulário de onboarding completo",
    });

    return NextResponse.json({ success: true, profileId: profile.id });
  } catch (error) {
    console.error("Onboarding error:", error);
    return NextResponse.json({ error: "Failed to save onboarding data" }, { status: 500 });
  }
}
