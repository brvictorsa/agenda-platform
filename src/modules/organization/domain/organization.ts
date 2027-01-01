// Aggregate root: Organization

import { AggregateRoot } from "@shared/domain/aggregate-root.js";
import { DomainError } from "@shared/domain/domain-error.js";

import { OrganizationName } from "@organization/domain/value-objects/organization-name.js";
import { UnitName } from "@organization/domain/value-objects/unit-name.js";
import { Timezone } from "@organization/domain/value-objects/timezone.js";
import { Unit } from "@organization/domain/entities/unit.js";

import { isUuid } from "@shared/helpers/uuid-helper.js";

export interface CreateOrganizationProps {
    id: string;
    name: string;
    firstUnit: {
        id: string;
        name: string;
        timezone: string;
    };
    createdAt?: Date;
}

export class Organization extends AggregateRoot {

    private constructor(
        id: string,
        public readonly name: OrganizationName,
        public readonly units: Unit[],
        public readonly createdAt: Date,
    ){
        super(id);
    }

    static create(props: CreateOrganizationProps): Organization {
        if(!isUuid(props.id) || !isUuid(props.firstUnit.id)){
            throw new DomainError(
                "Identifiers must be valid UUID's",
                "UUID_INVALID"
            );
        }

        const organization = new Organization(
            props.id, 
            OrganizationName.create(props.name),
            [],
            props.createdAt ?? new Date()
        );
        // For creating an organization, a first unit must be added by definition
        organization.addUnit(
            Unit.create({
                id: props.firstUnit.id,
                name: UnitName.create(props.firstUnit.name),
                timezone: Timezone.create(props.firstUnit.timezone),
            })
        );

        return organization;
    }

    getUnits(): readonly Unit[] {
        return [...this.units];
    }

    private addUnit(unit: Unit): void {
        const alreadyExists = this.units.some(item => item.id === unit.id);

        if(alreadyExists) {
            throw new DomainError(
                "Unit already exists in organization",
                "UNIT_ALREADY_EXISTS"
            );
        }

        this.units.push(unit);
    }     
}