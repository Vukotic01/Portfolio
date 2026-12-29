import { Project } from '@/types';

export const projects: Project[] = [
  {
    slug: 'electricity-forecasting',
    title: 'Electricity Demand Forecasting Platform',
    shortDescription:
      'A platform for forecasting a country\'s hourly electricity demand for the next day.',
    description:
      'A machine learning platform that will forecast a country\'s electricity demand for every hour of the next day, then score itself once actual demand is known. It is in progress: data ingestion and the dbt feature tables come first, followed by the model, the API and the dashboard.',
    problem:
      'Electricity demand has to be estimated a day ahead, and it depends on the hour, the weather and holidays. A useful forecast must rely only on data available at the time, and be compared with both actual demand and the official day-ahead forecast.',
    solution:
      'Airflow collects demand data from ENTSO-E and weather forecasts from Open-Meteo, stores them in S3 and PostgreSQL, and dbt builds tested feature tables. The next stages are LightGBM models versioned in MLflow, a FastAPI service, a Streamlit dashboard, drift monitoring and automated retraining.',
    outcome:
      'The ingestion jobs, the backfill and the tested dbt feature tables are in the repository. Forecast accuracy will be published after the model has been measured on real runs.',
    tech: ['Python', 'Airflow', 'dbt', 'PostgreSQL', 'LightGBM', 'MLflow', 'FastAPI'],
    tags: ['Data engineering'],
    githubUrl: 'https://github.com/Vukotic01/electricity-forecasting',
    demoUrl: null,
    featured: true,
  },
  {
    slug: 'wikipedia-activity-lakehouse',
    title: 'Wikipedia Activity Lakehouse',
    shortDescription:
      'A streaming and batch lakehouse that turns live Wikipedia edits into tested analytics tables.',
    description:
      'A local, open source lakehouse that collects edits from Wikimedia wikis as they happen, keeps the raw events, cleans them, and builds analytics tables and a dashboard. It shows the most edited articles, the share of bots, edit wars and the largest edits.',
    problem:
      'Live events arrive late, twice or malformed. The numbers still have to be correct, no event may be lost when a service restarts, and any day must be safe to process again.',
    solution:
      'A Python producer sends events to Kafka, and Spark Structured Streaming writes partitioned Parquet to S3-compatible storage. Watermarking handles late and duplicate events, and invalid ones go to a dead-letter queue with a reason. Every night Airflow rebuilds the recent days, and dbt builds and tests the DuckDB warehouse.',
    outcome:
      'The whole system runs locally with Docker Compose. Batch steps replace whole partitions, so repeated runs give the same result, and data that fails a dbt test never reaches the Streamlit dashboard.',
    tech: ['Python', 'Kafka', 'Spark', 'Airflow', 'dbt', 'DuckDB'],
    tags: ['Data engineering'],
    githubUrl: 'https://github.com/Vukotic01/wikipedia-activity-lakehouse',
    demoUrl: null,
    featured: true,
  },
  {
    slug: 'snaply',
    title: 'Snaply',
    shortDescription:
      'An Instagram-like platform with Go microservices, Kafka events and a Next.js frontend.',
    description:
      'A social platform where people create profiles, publish posts, follow each other, like, comment and chat. Each part of the system is a separate Go service in its own repository, and the web app is built with Next.js.',
    problem:
      'One action, such as a like or a new follower, affects several parts of a social platform. Those parts need to react without every service calling all the others directly.',
    solution:
      'Separate services handle users, posts, relations, likes, messages and notifications. They communicate through Kafka events and use Redis for caching. An API gateway checks JWT tokens, limits request rates, routes traffic and keeps WebSocket connections for live updates.',
    outcome:
      'The platform has a feed, profiles, likes, chat and live notifications. The shared infrastructure starts with Docker Compose.',
    tech: ['Go', 'Next.js', 'Kafka', 'Redis'],
    tags: ['Fullstack', 'Frontend', 'Backend'],
    githubUrl: 'https://github.com/Sn-ply',
    frontendUrl: 'https://github.com/Sn-ply/frontend',
    demoUrl: null,
    featured: true,
  },
  {
    slug: 'food-delivery-app',
    title: 'Food Delivery Web App',
    shortDescription:
      'A fullstack food ordering platform with an Angular frontend and C# backend.',
    description:
      'A complete food delivery web application split into two separate repositories — a frontend built with Angular (TypeScript) and a backend built with C#. The app allows users to browse restaurants, add items to a cart, and place food orders. The backend handles business logic, order management, and data persistence via a REST API consumed by the Angular frontend.',
    problem:
      'Building a real-world ordering system that cleanly separates frontend and backend concerns, with a typed Angular UI communicating with a structured C# REST API.',
    solution:
      'Implemented an Angular SPA for the client with component-based architecture and a C# backend with RESTful endpoints handling orders, menus, and user data. The two repositories share a well-defined API contract, keeping concerns cleanly separated.',
    outcome:
      'A working fullstack food ordering application demonstrating strong separation of concerns between frontend and backend layers, with a complete user flow from browsing to order placement.',
    tech: ['Angular', 'TypeScript', 'C#', '.NET', 'REST API'],
    tags: ['Fullstack', 'Frontend', 'Backend'],
    githubUrl: 'https://github.com/FoodDeliveryWebApp',
    frontendUrl: 'https://github.com/FoodDeliveryWebApp/frontend',
    backendUrl: 'https://github.com/FoodDeliveryWebApp/backend',
    demoUrl: null,
    featured: true,
    gallery: [
      {
        src: '/projects/food-delivery-app/signup.png',
        width: 857,
        height: 740,
        alt: {
          en: 'Scooti sign-in form with username and password fields',
          sr: 'Forma za prijavu u aplikaciju Scooti sa poljima za korisničko ime i lozinku',
        },
      },
      {
        src: '/projects/food-delivery-app/restaurants.png',
        width: 1654,
        height: 747,
        alt: {
          en: 'Restaurant list with search and three restaurants in Novi Sad',
          sr: 'Lista restorana sa pretragom i tri restorana u Novom Sadu',
        },
      },
      {
        src: '/projects/food-delivery-app/many.png',
        width: 1598,
        height: 786,
        alt: {
          en: 'Pizzeria Roma menu with dishes, prices and an empty cart',
          sr: 'Meni restorana Pizzeria Roma sa jelima, cenama i praznom korpom',
        },
      },
      {
        src: '/projects/food-delivery-app/admin-dash.png',
        width: 1672,
        height: 769,
        alt: {
          en: 'Admin dashboard for managing restaurants, delivery staff and reports',
          sr: 'Administratorska tabla za upravljanje restoranima, dostavljačima i prijavama',
        },
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}
