import { Skill, SkillCategory } from '@/types';

const skillsByCategory: Record<SkillCategory, string[]> = {
  Frontend: ['React', 'Angular', 'Vue.js', 'JavaScript', 'TypeScript', 'HTML', 'CSS'],
  Backend: ['Java', 'Python', 'PHP', 'Node.js', 'Go', 'C', 'C++'],
  'Data engineering': [
    'Apache Spark (PySpark)',
    'Apache Kafka',
    'Apache Airflow',
    'dbt',
    'DuckDB',
    'Parquet',
    'ETL / ELT',
  ],
  'Databases and cloud': [
    'SQL',
    'MySQL',
    'PostgreSQL',
    'Oracle',
    'Redis',
    'Neo4j',
    'Firebase',
    'AWS (S3, RDS)',
  ],
  'Machine learning': ['XGBoost', 'Feature engineering', 'Model deployment'],
  'DevOps and tools': ['Docker', 'Linux', 'Git', 'Cronicle', 'REST APIs'],
  'AI tools': ['Claude Code', 'Codex'],
  Languages: ['Serbian (native)', 'English (professional)'],
};

const categories = Object.keys(skillsByCategory) as SkillCategory[];

export const skills: Skill[] = categories.flatMap((category) =>
  skillsByCategory[category].map((name) => ({ name, category }))
);

export function getSkillsByCategory() {
  return categories.map((category) => ({
    category,
    skills: skills.filter((s) => s.category === category),
  }));
}
