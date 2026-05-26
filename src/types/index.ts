export type UserRole = "patient" | "nutritionist" | "doctor" | "admin";

export type PlanType = "starter" | "premium" | "vip";

export type SubscriptionStatus = "active" | "inactive" | "trial" | "cancelled";

export interface User {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
  role: UserRole;
  plan: PlanType;
  subscription_status: SubscriptionStatus;
  created_at: string;
  updated_at: string;
}

export interface PatientProfile {
  id: string;
  user_id: string;
  age: number;
  weight: number;
  height: number;
  goal_weight: number;
  goal: string;
  bmi: number;
  dietary_restrictions: string[];
  health_conditions: string[];
  medications: string[];
  activity_level: "sedentary" | "light" | "moderate" | "active" | "very_active";
  sleep_hours: number;
  water_intake: number;
  stress_level: 1 | 2 | 3 | 4 | 5;
  onboarding_completed: boolean;
  nutritionist_id?: string;
  doctor_id?: string;
  created_at: string;
  updated_at: string;
}

export interface WeightLog {
  id: string;
  patient_id: string;
  weight: number;
  note?: string;
  logged_at: string;
}

export interface MealPlan {
  id: string;
  patient_id: string;
  nutritionist_id: string;
  title: string;
  phase: number;
  start_date: string;
  end_date: string;
  file_url?: string;
  notes?: string;
  created_at: string;
}

export interface Meal {
  id: string;
  meal_plan_id: string;
  patient_id: string;
  name: string;
  type: "breakfast" | "morning_snack" | "lunch" | "afternoon_snack" | "dinner";
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  description: string;
  date: string;
  completed: boolean;
}

export interface WaterLog {
  id: string;
  patient_id: string;
  amount_ml: number;
  logged_at: string;
}

export interface WorkoutPlan {
  id: string;
  patient_id: string;
  title: string;
  file_url?: string;
  description: string;
  duration_minutes: number;
  days_per_week: number;
  created_at: string;
}

export interface WorkoutLog {
  id: string;
  patient_id: string;
  workout_plan_id?: string;
  name: string;
  duration_minutes: number;
  calories_burned: number;
  completed_at: string;
  notes?: string;
}

export interface Exam {
  id: string;
  patient_id: string;
  doctor_id?: string;
  title: string;
  type: "lab" | "imaging" | "consultation";
  file_url?: string;
  notes?: string;
  created_at: string;
  requested_by: "patient" | "doctor";
}

export interface Achievement {
  id: string;
  patient_id: string;
  type: AchievementType;
  title: string;
  description: string;
  icon: string;
  earned_at: string;
  xp_reward: number;
}

export type AchievementType =
  | "first_login"
  | "first_weight_log"
  | "streak_7"
  | "streak_14"
  | "streak_30"
  | "goal_5kg"
  | "goal_10kg"
  | "water_champion"
  | "workout_warrior"
  | "community_star"
  | "transformation_complete";

export interface Streak {
  id: string;
  patient_id: string;
  current_streak: number;
  longest_streak: number;
  last_active_date: string;
}

export interface CommunityPost {
  id: string;
  user_id: string;
  user: Pick<User, "name" | "avatar_url">;
  content: string;
  image_url?: string;
  likes_count: number;
  comments_count: number;
  is_liked_by_me?: boolean;
  challenge_id?: string;
  type: "update" | "transformation" | "challenge" | "motivation";
  created_at: string;
}

export interface CommunityComment {
  id: string;
  post_id: string;
  user_id: string;
  user: Pick<User, "name" | "avatar_url">;
  content: string;
  created_at: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  start_date: string;
  end_date: string;
  participants_count: number;
  xp_reward: number;
  type: "weight" | "water" | "workout" | "mindset" | "nutrition";
  image_url?: string;
  is_active: boolean;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "achievement" | "reminder";
  read: boolean;
  action_url?: string;
  created_at: string;
}

export interface PricingPlan {
  id: PlanType;
  name: string;
  price: number;
  price_annual?: number;
  description: string;
  features: string[];
  highlighted?: boolean;
  badge?: string;
  color: string;
}

export interface DashboardStats {
  current_weight: number;
  goal_weight: number;
  weight_lost: number;
  bmi: number;
  streak: number;
  water_today_ml: number;
  water_goal_ml: number;
  calories_today: number;
  calories_goal: number;
  workouts_this_week: number;
  achievements_total: number;
  xp_total: number;
  level: number;
}

export interface OnboardingData {
  // Personal
  name: string;
  email: string;
  phone: string;
  birth_date: string;
  gender: string;

  // Physical
  weight: number;
  height: number;
  goal_weight: number;

  // Goals
  primary_goal: string;
  motivation: string;
  timeline: string;

  // Lifestyle
  activity_level: string;
  sleep_hours: number;
  stress_level: number;
  work_schedule: string;

  // Nutrition
  dietary_restrictions: string[];
  food_allergies: string[];
  favorite_foods: string[];
  disliked_foods: string[];
  eating_frequency: string;
  water_intake: string;

  // Health
  health_conditions: string[];
  medications: string;
  previous_diets: string;
  current_symptoms: string[];

  // Additional
  how_heard: string;
  expectations: string;
  questions: string;

  // Photos (optional)
  front_photo?: File;
  side_photo?: File;
  back_photo?: File;
}

export interface AdminStats {
  total_users: number;
  active_subscriptions: number;
  monthly_revenue: number;
  new_users_this_month: number;
  total_weight_lost: number;
  avg_satisfaction: number;
  churn_rate: number;
  completion_rate: number;
}
