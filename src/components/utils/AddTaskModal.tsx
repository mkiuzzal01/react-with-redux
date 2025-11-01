import { useForm } from "react-hook-form";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Form, FormControl, FormField, FormItem } from "../ui/form";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { cn } from "../../lib/utils";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "../ui/calendar";
import type { SubmitHandler } from "react-hook-form";
import type { ITask, IUser } from "../../redux/types";
import { useState } from "react";

interface ModalProps {
  onSubmit: SubmitHandler<ITask>;
  users: IUser[];
}

export function AddTaskModal({ onSubmit, users }: ModalProps) {
  const [open, setOpen] = useState(false);
  const form  = useForm();
  const handleSubmit = (data: any) => {
    onSubmit(data);
    setOpen(false);
    form.reset();
  };

  return null;
}
