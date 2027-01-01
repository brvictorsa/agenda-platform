import { randomUUIDv7 } from "node:crypto";
import { isUuid } from "@shared/helpers/uuid-helper.js";

import type { OrganizationRepository } from "@organization/application/contracts/organization-repository.js";

import { Timezone } from "@organization/domain/value-objects/timezone.js";
import { UnitName } from "@organization/domain/value-objects/unit-name.js";
import { Unit } from "@organization/domain/entities/unit.js";

import { DomainError } from "@shared/domain/domain-error.js";

export interface CreateUnitInput {
    organizationId: string;
    name: string;
    timezone: string;
}

export interface CreateUnitOutput {
    id: string;
    organizationId: string;
    name: string;
    timezone: string;
}

export class CreateUnit {
  constructor(
    private readonly organizations: OrganizationRepository,
  ) {}

  async execute(input: CreateUnitInput): Promise<CreateUnitOutput> {
    if (!isUuid(input.organizationId)) {
      throw new DomainError(
        "Organization ID is invalid.",
        "ORGANIZATION_ID_INVALID",
      );
    }

    const unit = Unit.create({
      id: randomUUIDv7(),
      name: UnitName.create(input.name),
      timezone: Timezone.create(input.timezone),
    });

    await this.organizations.addUnit(input.organizationId, unit);

    return {
      id: unit.id,
      organizationId: input.organizationId,
      name: unit.name.value,
      timezone: unit.timezone.value,
    };
  }
}
