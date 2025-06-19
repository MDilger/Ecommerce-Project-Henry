import { SetMetadata } from "@nestjs/common"
import { Role } from "src/roles/roles.enum"

export const Roles = (...role: Role[])=>
    SetMetadata('role', role);