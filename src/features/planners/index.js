// Hooks públicos de dominio
export { usePlanner } from "./hooks/usePlanner";

// Modales reutilizables en flujos transversales (ej. Dashboard)
export { PlannerModal } from "./components/PlannerModal";
export { FixedTaskModal } from "./components/FixedTaskModal";

// Mutations requeridas por composición externa
export { useCreateFixedTaskMutation } from "./mutations/useCreateFixedTaskMutation";
export { useUpdateFixedTaskMutation } from "./mutations/useUpdateFixedTaskMutation";
export { useScheduleTasksForWeekMutation } from "./mutations/useScheduleTasksForWeekMutation";
export { useDeletePlannerMutation } from "./mutations/useDeletePlannerMutation";
export { useReorderPlannerEventsMutation } from "./mutations/useReorderPlannerEventsMutation";

// Punto de entrada y registro de rutas
export { PlannerPage } from "./pages/PlannerPage";
export { plannersRoutes } from "./routes/plannersRoutes";
