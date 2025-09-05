-- Stripe関連テーブル（Payment Intent, Setup Intent, Subscription用）

-- 1. 商品テーブル（一回払い用）
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL, -- 小数点以下2桁対応
  currency TEXT NOT NULL DEFAULT 'jpy',
  stripe_price_id_test TEXT, -- Test環境用
  stripe_price_id_live TEXT, -- Live環境用
  category TEXT CHECK (category IN ('plugin', 'course', 'service', 'addon')),
  is_active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Stripe支払いテーブル
CREATE TABLE IF NOT EXISTS stripe_payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  stripe_payment_intent_id TEXT UNIQUE NOT NULL,
  stripe_customer_id TEXT NOT NULL,
  amount INTEGER NOT NULL,
  currency TEXT NOT NULL DEFAULT 'jpy',
  status TEXT NOT NULL,
  payment_method TEXT,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. インデックス作成
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_is_active ON products(is_active);
CREATE INDEX IF NOT EXISTS idx_products_sort_order ON products(sort_order);
CREATE INDEX IF NOT EXISTS idx_products_price ON products(price);

CREATE INDEX IF NOT EXISTS idx_stripe_payments_user_id ON stripe_payments(user_id);
CREATE INDEX IF NOT EXISTS idx_stripe_payments_stripe_payment_intent_id ON stripe_payments(stripe_payment_intent_id);
CREATE INDEX IF NOT EXISTS idx_stripe_payments_status ON stripe_payments(status);

-- 4. RLS有効化
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE stripe_payments ENABLE ROW LEVEL SECURITY;

-- 5. RLSポリシー
CREATE POLICY "select_products_public" ON products
  FOR SELECT USING (is_active = true);

CREATE POLICY "select_stripe_payments_own" ON stripe_payments
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "service_access_products" ON products
  FOR ALL USING (true);

CREATE POLICY "service_access_stripe_payments" ON stripe_payments
  FOR ALL USING (true);

-- 6. トリガー
CREATE TRIGGER update_products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_stripe_payments_updated_at
  BEFORE UPDATE ON stripe_payments
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- 7. Stripeセットアップインテントテーブル
CREATE TABLE IF NOT EXISTS stripe_setup_intents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  stripe_setup_intent_id TEXT UNIQUE NOT NULL,
  stripe_customer_id TEXT NOT NULL,
  status TEXT NOT NULL,
  payment_method_types TEXT[],
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 8. サブスクリプションプランテーブル
CREATE TABLE IF NOT EXISTS subscription_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  -- 月額プラン
  monthly_price DECIMAL(10,2), -- 小数点以下2桁対応
  monthly_stripe_price_id_test TEXT, -- Test環境用
  monthly_stripe_price_id_live TEXT, -- Live環境用
  -- 年額プラン
  yearly_price DECIMAL(10,2), -- 小数点以下2桁対応
  yearly_stripe_price_id_test TEXT, -- Test環境用
  yearly_stripe_price_id_live TEXT, -- Live環境用
  -- 共通設定
  currency TEXT NOT NULL DEFAULT 'jpy',
  billing_cycle TEXT NOT NULL CHECK (billing_cycle IN ('monthly', 'yearly', 'both')),
  features JSONB DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  trial_days INTEGER DEFAULT 0,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 9. ユーザーサブスクリプションテーブル
CREATE TABLE IF NOT EXISTS user_subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  stripe_subscription_id TEXT UNIQUE NOT NULL,
  stripe_customer_id TEXT NOT NULL,
  plan_key TEXT NOT NULL,
  price_id TEXT NOT NULL,
  status TEXT NOT NULL,
  started_at TIMESTAMP WITH TIME ZONE,
  ended_at TIMESTAMP WITH TIME ZONE,
  environment TEXT DEFAULT 'test',
  payment_reason TEXT DEFAULT 'subscription',
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 10. 追加インデックス作成
CREATE INDEX IF NOT EXISTS idx_stripe_setup_intents_user_id ON stripe_setup_intents(user_id);
CREATE INDEX IF NOT EXISTS idx_stripe_setup_intents_stripe_setup_intent_id ON stripe_setup_intents(stripe_setup_intent_id);
CREATE INDEX IF NOT EXISTS idx_stripe_setup_intents_status ON stripe_setup_intents(status);

CREATE INDEX IF NOT EXISTS idx_subscription_plans_billing_cycle ON subscription_plans(billing_cycle);
CREATE INDEX IF NOT EXISTS idx_subscription_plans_is_active ON subscription_plans(is_active);
CREATE INDEX IF NOT EXISTS idx_subscription_plans_sort_order ON subscription_plans(sort_order);

CREATE INDEX IF NOT EXISTS idx_user_subscriptions_user_id ON user_subscriptions(user_id);
CREATE INDEX IF NOT EXISTS idx_user_subscriptions_stripe_subscription_id ON user_subscriptions(stripe_subscription_id);
CREATE INDEX IF NOT EXISTS idx_user_subscriptions_status ON user_subscriptions(status);

-- 11. 追加RLS有効化
ALTER TABLE stripe_setup_intents ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscription_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_subscriptions ENABLE ROW LEVEL SECURITY;

-- 12. 追加RLSポリシー
CREATE POLICY "select_stripe_setup_intents_own" ON stripe_setup_intents
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "select_subscription_plans_public" ON subscription_plans
  FOR SELECT USING (is_active = true);

CREATE POLICY "select_user_subscriptions_own" ON user_subscriptions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "service_access_stripe_setup_intents" ON stripe_setup_intents
  FOR ALL USING (true);

CREATE POLICY "service_access_subscription_plans" ON subscription_plans
  FOR ALL USING (true);

CREATE POLICY "service_access_user_subscriptions" ON user_subscriptions
  FOR ALL USING (true);

-- 13. 追加トリガー
CREATE TRIGGER update_stripe_setup_intents_updated_at
  BEFORE UPDATE ON stripe_setup_intents
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_subscription_plans_updated_at
  BEFORE UPDATE ON subscription_plans
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_subscriptions_updated_at
  BEFORE UPDATE ON user_subscriptions
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- 14. 制約
ALTER TABLE products 
ADD CONSTRAINT check_price_positive 
CHECK (price > 0);

ALTER TABLE subscription_plans 
ADD CONSTRAINT check_monthly_price_positive 
CHECK (monthly_price IS NULL OR monthly_price > 0);

ALTER TABLE subscription_plans 
ADD CONSTRAINT check_yearly_price_positive 
CHECK (yearly_price IS NULL OR yearly_price > 0);

ALTER TABLE subscription_plans 
ADD CONSTRAINT check_at_least_one_price 
CHECK (monthly_price IS NOT NULL OR yearly_price IS NOT NULL);

ALTER TABLE subscription_plans 
ADD CONSTRAINT check_trial_days_non_negative 
CHECK (trial_days >= 0);
