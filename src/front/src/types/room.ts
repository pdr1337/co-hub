export interface RoomResource {
  id: string;
  nome: string;
  quantidade: number;
  valor: number;
}

export interface Room {
  id: string;
  donoId: string;
  donoNome: string;
  nome: string;
  capacidade: number;
  tipo: string;
  ruaComplemento: string;
  bairro: string;
  cidade: string;
  valorHora: number;
  imagemSalaUrl: string;
  mapaUrl: string | null;
  recursos: RoomResource[];
}

export interface CreateRoomResourcePayload {
  nome: string;
  quantidade: number;
  valor: number;
}

export interface CreateRoomPayload {
  nome: string;
  capacidade: number;
  tipo: string;
  ruaComplemento: string;
  bairro: string;
  cidade: string;
  valorHora: number;
  mapaUrl: string;
  recursos: CreateRoomResourcePayload[];
  imagemSala: File;
}

export interface UpdateRoomPayload {
  nome: string;
  capacidade: number;
  tipo: string;
  ruaComplemento: string;
  bairro: string;
  cidade: string;
  valorHora: number;
  mapaUrl: string;
  recursos: CreateRoomResourcePayload[];
  imagemSala?: File | null;
}
