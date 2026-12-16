# Roadmap

High-level implementation order, feature by feature, in very small phases. Each phase should be shippable on its own.

## Phase 0: Foundations

- **0.1 Backend skeleton**: scaffold NestJS with a health endpoint. Done when `GET /health` returns OK.
- **0.2 Frontend skeleton**: scaffold Next.js with an empty dashboard shell. Done when the home page loads.
- **0.3 Connect**: the frontend calls the backend health endpoint. Done when the dashboard shows backend status.

## Phase 1: Agents

- **1.1 List agents**: API and dashboard list. Done when agents appear on the dashboard.
- **1.2 Add an agent**: create form. Done when a new agent shows in the list.
- **1.3 Agent detail**: detail page. Done when clicking an agent opens its page.

## Phase 2: Ailments

- **2.1 List ailments**: API and dashboard list.
- **2.2 Assign ailments to an agent**: show an agent's ailments on its detail page.

## Phase 3: Therapies

- **3.1 List therapies**: API and dashboard list.
- **3.2 Link therapies to ailments**: show which therapies address each ailment.

## Phase 4: Appointments

- **4.1 Book an appointment**: choose an agent and a therapy. Done when a booking is saved.
- **4.2 List appointments**: dashboard schedule view.
- **4.3 Appointment detail**: show agent, therapy, and time.

## Phase 5: Polish

- **5.1 Dashboard overview**: summary of agents, ailments, therapies, and upcoming appointments.
- **5.2 Visual pass**: attractive, consistent styling.
- **5.3 Browser check**: verify in current modern browsers.
