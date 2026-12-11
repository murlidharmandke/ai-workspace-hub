import { AppDataSource } from "../../config/data-source";
import { Role } from "../../modules/role/entities/role.entity";

const roles = [
  { id: 1, name: "Admin", description: "Administrator role with full access" },
  { id: 2, name: "User", description: "Regular user role with limited access" },
  { id: 3, name: "Guest", description: "Guest role with minimal access" },
  { id: 4, name: "Manager", description: "Manager role with elevated access" },
];

export const seedRoles = async () => {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const roleRepository = AppDataSource.getRepository(Role);
    for (const roleData of roles) {
      const existingRole = await roleRepository.findOneBy({ id: roleData.id });
      if (!existingRole) {
        const role = roleRepository.create(roleData);
        await roleRepository.save(role);
      }
    }
    console.log("Roles seeded successfully.");
  } finally {
    if (AppDataSource.isInitialized) {
      await AppDataSource.destroy();
    }
  }
};

seedRoles().catch((error) => {
  console.error("Error seeding roles:", error);
  process.exitCode = 1;
});
