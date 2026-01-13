export interface CreateBoothInput {
  name: string;
  location: string;
}

export interface UpdateBoothInput extends Partial<CreateBoothInput> {
  status?: "active" | "maintenance" | "inactive";
}
