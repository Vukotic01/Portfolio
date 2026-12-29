import { Experience } from '@/types';

export const experience: Experience[] = [
  {
    company: 'Gemini Infotech',
    role: 'Software Developer',
    industry: 'Online casino / iGaming industry',
    period: 'May 2025 – Present',
    location: 'Belgrade, Serbia',
    current: true,
    bullets: [
      'Develop and maintain the player activity data pipelines end-to-end in Python and MySQL (Docker, Cronicle), from source extraction to report-ready tables, processing millions of rows and saving several hours of manual reporting per week.',
      'Keep pipelines reliable in production with re-runnable (idempotent) jobs, data quality checks and investigation of failed runs and data discrepancies reported by business teams.',
      'Work with AWS, using RDS (MySQL) as the production database and S3 buckets to store, transfer and manage data files and exports used by the pipelines and reports.',
      'Design data models and optimize complex MySQL queries across multi-table player activity datasets, making key reports 2–3x faster as data volumes grow.',
      'Took a high-value player prediction model (XGBoost) from idea to production, from feature engineering on player behavior data to deployment, working with VIP and retention teams to identify high-value players early.',
      'Turn business requirements into 10+ dashboards and reports tracking the activity of 1M+ players, owning the data layer and REST APIs behind them.',
      'Introduce code review practices and clean code standards within the team, improving code quality and maintainability.',
    ],
  },
];
