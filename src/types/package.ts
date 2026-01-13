export interface CreatePackageInput {
  name: string;
  price: number;
  durationMinutes: number;
  stickerCount: number;
  filterCount: number;
  photoStripCount: number;
  thumbnailUrl?: string;
}

export interface UpdatePackageInput extends Partial<CreatePackageInput> {
  status?: "active" | "inactive";
}
