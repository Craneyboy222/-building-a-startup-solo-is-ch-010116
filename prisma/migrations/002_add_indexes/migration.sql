CREATE INDEX idx_users_email ON Users(email);
CREATE INDEX idx_videos_userId ON Videos(userId);
CREATE INDEX idx_tasks_userId ON Tasks(userId);
CREATE INDEX idx_events_userId ON Events(userId);
CREATE INDEX idx_crm_userId ON CRM(userId);
CREATE INDEX idx_ai_insights_userId ON AI_Insights(userId);