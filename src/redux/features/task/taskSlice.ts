import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";
import type { ITask } from "../../types";
import type { RootState } from "../../store";
import { deleteUser } from "../users/userSlice";

interface InitialState {
  tasks: ITask[];
  filter: "ALL" | "Heigh" | "Medium" | "Low";
}

type DraftTask = Pick<
  ITask,
  "title" | "description" | "dueDate" | "priority" | "assignedUser"
>;

const createTask = (taskData: DraftTask): ITask => {
  return {
    id: nanoid(),
    isCompleted: false,
    ...taskData,
  };
};

const initialState: InitialState = {
  tasks: [
    {
      id: "01",
      title: "Frontend Development",
      description: "HTML,CSS,JavaScript",
      dueDate: new Date("2025-05-10"),
      isCompleted: false,
      priority: "Heigh",
      assignedUser: null,
    },
    {
      id: "02",
      title: "Backend Development",
      description: "Node,Express,MongoDB",
      dueDate: new Date("2025-05-10"),
      isCompleted: false,
      priority: "Medium",
      assignedUser: null,
    },
  ],
  filter: "ALL",
};


