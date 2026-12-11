import { AppDataSource} from "../../config/data-source";
import { Permission } from "../../modules/permissions/entities/permissions.entity";

const permissions = [
  { id: 1, name: "CREATE_USER", description: "Permission to create a user" },
  { id: 2, name: "READ_USER", description: "Permission to read user information" },
  { id: 3, name: "UPDATE_USER", description: "Permission to update user information" },
  { id: 4, name: "DELETE_USER", description: "Permission to delete a user" },
  { id: 5, name:"PROJECT_CREATE", description: "Permission to create a project" },
  { id: 6, name:"PROJECT_READ", description: "Permission to read project information" },
  { id: 7, name:"PROJECT_UPDATE", description: "Permission to update project information" },
  { id: 8, name:"PROJECT_DELETE", description: "Permission to delete a project" },
  {id: 9, name:"DOCUMENT_UPLOAD", description: "Permission to upload a document" },
  {id: 10, name:"DOCUMENT_READ", description: "Permission to read a document" },
];

export const seedPermissions = async ()=>{
    try{
        if(!AppDataSource.isInitialized){
            await AppDataSource.initialize();
        }
        const permissionRepository = AppDataSource.getRepository(Permission);
        for(const permissionData of permissions){
            const existingPermission = await permissionRepository.findOneBy({id: permissionData.id});
            if(!existingPermission){
                const permission = permissionRepository.create(permissionData);
                await permissionRepository.save(permission);
            }
        }
    } finally {
        if (AppDataSource.isInitialized) {
            await AppDataSource.destroy();
        }
    }
}

seedPermissions().catch((error) => {
    console.error("Error seeding permissions:", error);
    process.exitCode = 1;
})