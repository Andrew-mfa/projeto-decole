-- ================================================
-- PROJETO DECOLE — DATABASE SCHEMA
-- PostgreSQL / Supabase
-- ================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ================================================
-- ENUMS
-- ================================================
CREATE TYPE user_role AS ENUM ('patient', 'nutritionist', 'doctor', 'admin');
CREATE TYPE plan_type AS ENUM ('starter', 'premium', 'vip');
CREATE TYPE subscription_status AS ENUM ('active', 'inactive', 'trial', 'cancelled');
CREATE TYPE meal_type AS ENUM ('breakfast', 'morning_snack', 'lunch', 'afternoon_snack', 'dinner');
CREATE TYPE activity_level AS ENUM ('sedentary', 'light', 'moderate', 'active', 'very_active');
CREATE TYPE exam_type AS ENUM ('lab', 'imaging', 'consultation');
CREATE TYPE post_type AS ENUM ('update', 'transformation', 'challenge', 'motivation');
CREATE TYPE challenge_type AS ENUM ('weight', 'water', 'workout', 'mindset', 'nutrition');
CREATE TYPE notification_type AS ENUM ('info', 'success', 'warning', 'achievement', 'reminder');

-- ================================================
-- PROFILES (extends Supabase Auth)
-- ================================================
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  avatar_url TEXT,
  role user_role NOT NULL DEFAULT 'patient',
  plan plan_type NOT NULL DEFAULT 'starter',
  subscription_status subscription_status NOT NULL DEFAULT 'trial',
  hotmart_subscription_id TEXT,
  stripe_customer_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ================================================
-- PATIENT PROFILES
-- ================================================
CREATE TABLE patient_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  age INTEGER,
  weight DECIMAL(5,2),
  height DECIMAL(5,2),
  goal_weight DECIMAL(5,2),
  goal TEXT,
  bmi DECIMAL(4,2) GENERATED ALWAYS AS (
    CASE WHEN height > 0 THEN weight / POWER(height / 100.0, 2) ELSE NULL END
  ) STORED,
  dietary_restrictions TEXT[] DEFAULT '{}',
  health_conditions TEXT[] DEFAULT '{}',
  medications TEXT,
  food_allergies TEXT,
  favorite_foods TEXT,
  disliked_foods TEXT,
  activity_level activity_level DEFAULT 'sedentary',
  sleep_hours INTEGER,
  stress_level INTEGER CHECK (stress_level BETWEEN 1 AND 5),
  water_intake TEXT,
  work_schedule TEXT,
  primary_goal TEXT,
  timeline TEXT,
  motivation TEXT,
  expectations TEXT,
  questions TEXT,
  how_heard TEXT,
  symptoms TEXT[] DEFAULT '{}',
  previous_diets TEXT,
  onboarding_completed BOOLEAN DEFAULT FALSE,
  nutritionist_id UUID REFERENCES profiles(id),
  doctor_id UUID REFERENCES profiles(id),
  front_photo_url TEXT,
  side_photo_url TEXT,
  back_photo_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id)
);

-- ================================================
-- WEIGHT LOGS
-- ================================================
CREATE TABLE weight_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  patient_id UUID NOT NULL REFERENCES patient_profiles(id) ON DELETE CASCADE,
  weight DECIMAL(5,2) NOT NULL,
  note TEXT,
  logged_at TIMESTAMPTZ DEFAULT NOW()
);

-- ================================================
-- MEAL PLANS
-- ================================================
CREATE TABLE meal_plans (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  patient_id UUID NOT NULL REFERENCES patient_profiles(id) ON DELETE CASCADE,
  nutritionist_id UUID NOT NULL REFERENCES profiles(id),
  title TEXT NOT NULL,
  phase INTEGER NOT NULL DEFAULT 1,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  file_url TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ================================================
-- MEALS (daily tracking)
-- ================================================
CREATE TABLE meals (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  meal_plan_id UUID REFERENCES meal_plans(id) ON DELETE CASCADE,
  patient_id UUID NOT NULL REFERENCES patient_profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  type meal_type NOT NULL,
  calories INTEGER DEFAULT 0,
  protein DECIMAL(5,2) DEFAULT 0,
  carbs DECIMAL(5,2) DEFAULT 0,
  fat DECIMAL(5,2) DEFAULT 0,
  description TEXT,
  date DATE NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMPTZ
);

-- ================================================
-- WATER LOGS
-- ================================================
CREATE TABLE water_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  patient_id UUID NOT NULL REFERENCES patient_profiles(id) ON DELETE CASCADE,
  amount_ml INTEGER NOT NULL DEFAULT 250,
  logged_at TIMESTAMPTZ DEFAULT NOW()
);

-- ================================================
-- WORKOUT PLANS
-- ================================================
CREATE TABLE workout_plans (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  patient_id UUID NOT NULL REFERENCES patient_profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  file_url TEXT,
  description TEXT,
  duration_minutes INTEGER DEFAULT 30,
  days_per_week INTEGER DEFAULT 3,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ================================================
-- WORKOUT LOGS
-- ================================================
CREATE TABLE workout_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  patient_id UUID NOT NULL REFERENCES patient_profiles(id) ON DELETE CASCADE,
  workout_plan_id UUID REFERENCES workout_plans(id),
  name TEXT NOT NULL,
  duration_minutes INTEGER DEFAULT 0,
  calories_burned INTEGER DEFAULT 0,
  completed_at TIMESTAMPTZ DEFAULT NOW(),
  notes TEXT
);

-- ================================================
-- EXAMS
-- ================================================
CREATE TABLE exams (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  patient_id UUID NOT NULL REFERENCES patient_profiles(id) ON DELETE CASCADE,
  doctor_id UUID REFERENCES profiles(id),
  title TEXT NOT NULL,
  type exam_type NOT NULL DEFAULT 'lab',
  file_url TEXT,
  notes TEXT,
  doctor_notes TEXT,
  requested_by TEXT NOT NULL DEFAULT 'doctor',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ================================================
-- STREAKS
-- ================================================
CREATE TABLE streaks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  patient_id UUID NOT NULL REFERENCES patient_profiles(id) ON DELETE CASCADE,
  current_streak INTEGER DEFAULT 0,
  longest_streak INTEGER DEFAULT 0,
  last_active_date DATE DEFAULT CURRENT_DATE,
  UNIQUE(patient_id)
);

-- ================================================
-- ACHIEVEMENTS
-- ================================================
CREATE TABLE achievements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  patient_id UUID NOT NULL REFERENCES patient_profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  icon TEXT,
  earned_at TIMESTAMPTZ DEFAULT NOW(),
  xp_reward INTEGER DEFAULT 0
);

-- XP totals (materialized via view)
CREATE TABLE xp_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  patient_id UUID NOT NULL REFERENCES patient_profiles(id) ON DELETE CASCADE,
  amount INTEGER NOT NULL,
  reason TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ================================================
-- COMMUNITY
-- ================================================
CREATE TABLE community_posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  image_url TEXT,
  likes_count INTEGER DEFAULT 0,
  comments_count INTEGER DEFAULT 0,
  type post_type DEFAULT 'update',
  challenge_id UUID,
  is_pinned BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE community_likes (
  post_id UUID NOT NULL REFERENCES community_posts(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY(post_id, user_id)
);

CREATE TABLE community_comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  post_id UUID NOT NULL REFERENCES community_posts(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ================================================
-- CHALLENGES
-- ================================================
CREATE TABLE challenges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  participants_count INTEGER DEFAULT 0,
  xp_reward INTEGER DEFAULT 50,
  type challenge_type DEFAULT 'mindset',
  image_url TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE challenge_participants (
  challenge_id UUID NOT NULL REFERENCES challenges(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  completed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMPTZ,
  PRIMARY KEY(challenge_id, user_id)
);

-- ================================================
-- NOTIFICATIONS
-- ================================================
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type notification_type DEFAULT 'info',
  read BOOLEAN DEFAULT FALSE,
  action_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ================================================
-- EMAIL LOGS
-- ================================================
CREATE TABLE email_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id),
  to_email TEXT NOT NULL,
  subject TEXT NOT NULL,
  template TEXT NOT NULL,
  status TEXT DEFAULT 'sent',
  sent_at TIMESTAMPTZ DEFAULT NOW()
);

-- ================================================
-- INDEXES
-- ================================================
CREATE INDEX idx_patient_profiles_user_id ON patient_profiles(user_id);
CREATE INDEX idx_weight_logs_patient_id ON weight_logs(patient_id);
CREATE INDEX idx_weight_logs_logged_at ON weight_logs(logged_at DESC);
CREATE INDEX idx_meals_patient_date ON meals(patient_id, date);
CREATE INDEX idx_water_logs_patient ON water_logs(patient_id);
CREATE INDEX idx_water_logs_date ON water_logs(logged_at);
CREATE INDEX idx_community_posts_created ON community_posts(created_at DESC);
CREATE INDEX idx_notifications_user ON notifications(user_id, read);
CREATE INDEX idx_achievements_patient ON achievements(patient_id);

-- ================================================
-- ROW LEVEL SECURITY
-- ================================================
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE patient_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE weight_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE meals ENABLE ROW LEVEL SECURITY;
ALTER TABLE water_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE meal_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE exams ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Profiles: users see their own
CREATE POLICY "users_own_profile" ON profiles
  FOR ALL USING (auth.uid() = id);

-- Nutritionists and admins see all patients
CREATE POLICY "nutritionists_see_patients" ON patient_profiles
  FOR SELECT USING (
    auth.uid() = user_id
    OR EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid()
      AND p.role IN ('nutritionist', 'doctor', 'admin')
    )
  );

CREATE POLICY "patients_own_data" ON patient_profiles
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "patients_update_own" ON patient_profiles
  FOR UPDATE USING (auth.uid() = user_id);

-- Weight logs: own data
CREATE POLICY "weight_own" ON weight_logs
  FOR ALL USING (
    patient_id IN (
      SELECT id FROM patient_profiles WHERE user_id = auth.uid()
    )
    OR EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('nutritionist', 'doctor', 'admin')
    )
  );

-- Community posts: everyone can read, own can write
CREATE POLICY "community_read_all" ON community_posts
  FOR SELECT USING (TRUE);

CREATE POLICY "community_own_write" ON community_posts
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "community_own_update" ON community_posts
  FOR UPDATE USING (auth.uid() = user_id);

-- Notifications: own
CREATE POLICY "notifications_own" ON notifications
  FOR ALL USING (auth.uid() = user_id);

-- ================================================
-- FUNCTIONS & TRIGGERS
-- ================================================

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_timestamp
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_patient_profiles_timestamp
  BEFORE UPDATE ON patient_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Auto-create patient profile and streak on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, name, email)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'name', 'Usuária'), NEW.email)
  ON CONFLICT DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Update streak on daily login
CREATE OR REPLACE FUNCTION update_streak(p_patient_id UUID)
RETURNS VOID AS $$
DECLARE
  v_last_date DATE;
  v_current_streak INTEGER;
  v_longest_streak INTEGER;
BEGIN
  SELECT last_active_date, current_streak, longest_streak
  INTO v_last_date, v_current_streak, v_longest_streak
  FROM streaks WHERE patient_id = p_patient_id;

  IF NOT FOUND THEN
    INSERT INTO streaks (patient_id, current_streak, longest_streak, last_active_date)
    VALUES (p_patient_id, 1, 1, CURRENT_DATE);
    RETURN;
  END IF;

  IF v_last_date = CURRENT_DATE THEN
    RETURN; -- Already logged today
  ELSIF v_last_date = CURRENT_DATE - 1 THEN
    v_current_streak := v_current_streak + 1;
  ELSE
    v_current_streak := 1; -- Streak broken
  END IF;

  IF v_current_streak > v_longest_streak THEN
    v_longest_streak := v_current_streak;
  END IF;

  UPDATE streaks SET
    current_streak = v_current_streak,
    longest_streak = v_longest_streak,
    last_active_date = CURRENT_DATE
  WHERE patient_id = p_patient_id;
END;
$$ LANGUAGE plpgsql;

-- ================================================
-- SEED DATA (plans & challenges)
-- ================================================
INSERT INTO challenges (title, description, start_date, end_date, xp_reward, type) VALUES
  ('Desafio da Água', 'Beba 2L de água por dia durante 7 dias consecutivos', CURRENT_DATE, CURRENT_DATE + 7, 50, 'water'),
  ('Semana dos Treinos', 'Complete pelo menos 5 treinos em 7 dias', CURRENT_DATE, CURRENT_DATE + 7, 100, 'workout'),
  ('Diário de Gratidão', 'Escreva 3 gratidões por dia durante 5 dias', CURRENT_DATE, CURRENT_DATE + 5, 75, 'mindset');
