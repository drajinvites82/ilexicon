/** The kinds of roles we hire for, shown on /careers. These are skill areas, not open vacancies. */
export type Role = {
  id: string;                          // slug
  title: string;
  skills: string[];
  summary: string;                     // ≤ 2 sentences, no client, no city
};

export const roles: Role[] = [
  {
    id: 'full-stack-developer',
    title: 'Full-Stack Developer',
    skills: ['React', 'Node or .NET', 'REST APIs', 'SQL', 'Git'],
    summary: 'Builds and maintains web applications and internal tools on mainstream stacks. Comfortable owning a feature end to end, from database to UI.',
  },
  {
    id: 'sap-consultant',
    title: 'SAP Consultant',
    skills: ['SAP S/4HANA', 'FI/CO or MM/SD', 'ABAP exposure', 'Integration', 'Requirements gathering'],
    summary: 'Functional consultant for implementation, rollout and support engagements. Works with business stakeholders to configure, test and document SAP processes.',
  },
  {
    id: 'database-architect',
    title: 'Database Architect',
    skills: ['SQL Server or PostgreSQL', 'Data modeling', 'Performance tuning', 'Migrations', 'Azure or AWS'],
    summary: 'Designs and tunes relational databases for line-of-business and reporting workloads. Leads schema design, migrations and performance work.',
  },
  {
    id: 'cloud-devops-engineer',
    title: 'Cloud & DevOps Engineer',
    skills: ['AWS or Azure', 'Terraform', 'CI/CD', 'Docker', 'Monitoring'],
    summary: 'Owns infrastructure, pipelines and environments for application teams. Automates deployments and keeps production boring.',
  },
  {
    id: 'data-engineer',
    title: 'Data Engineer',
    skills: ['Python', 'SQL', 'dbt or Airflow', 'Power BI', 'Data warehousing'],
    summary: 'Builds pipelines, data models and reporting layers over operational systems. Turns scattered data into dashboards people open.',
  },
  {
    id: 'qa-automation-engineer',
    title: 'QA Automation Engineer',
    skills: ['Playwright or Selenium', 'API testing', 'Test planning', 'CI integration', 'JavaScript or Python'],
    summary: 'Designs and automates test coverage for web applications and integrations. Works alongside developers from the first sprint, not after it.',
  },
];
