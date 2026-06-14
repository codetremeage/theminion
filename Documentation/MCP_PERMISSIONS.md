# THE MINION — PERMISSIONS MCP

## Purpose

Role-based access control (RBAC) system defining who can perform what actions within a company.

---

## Role Hierarchy

```
Owner (Creator)
  ↓
Admin (Full access after owner)
  ↓
Manager (Department/Team lead)
  ↓
Viewer (Read-only access)
```

---

## Roles and Permissions

### Owner Role

**Company Level:**
- ✅ Create company
- ✅ Delete company
- ✅ Update company settings
- ✅ Transfer ownership
- ✅ Manage all members

**Organization:**
- ✅ Create department
- ✅ Update department
- ✅ Delete department
- ✅ Create position
- ✅ Update position
- ✅ Delete position
- ✅ Restructure organization

**Minions:**
- ✅ Create minion
- ✅ Update minion
- ✅ Delete minion
- ✅ Modify capabilities
- ✅ Assign position
- ✅ Assign department

**Work:**
- ✅ Create goal
- ✅ Update goal
- ✅ Create project
- ✅ Update project
- ✅ Create work unit
- ✅ Update work unit
- ✅ Assign work
- ✅ Reassign work
- ✅ Cancel work

**Reviews:**
- ✅ Approve deliverable
- ✅ Reject deliverable
- ✅ Request revision
- ✅ Review any agent

**Analytics:**
- ✅ View all analytics
- ✅ View all reports
- ✅ Export data

**Settings:**
- ✅ Manage all settings
- ✅ View audit log
- ✅ Manage integrations

---

### Admin Role

**Organization:**
- ✅ Create department
- ✅ Update department
- ❌ Delete department (only Owner)
- ✅ Create position
- ✅ Update position
- ❌ Delete position (only Owner)

**Minions:**
- ✅ Create minion
- ✅ Update minion
- ❌ Delete minion (only Owner)
- ✅ Modify capabilities
- ✅ Assign position
- ✅ Assign department

**Work:**
- ✅ Create goal
- ✅ Update goal
- ✅ Create project
- ✅ Update project
- ✅ Create work unit
- ✅ Update work unit
- ✅ Assign work
- ✅ Reassign work
- ✅ Cancel work

**Reviews:**
- ✅ Approve deliverable
- ✅ Reject deliverable
- ✅ Request revision
- ✅ Review any agent

**Analytics:**
- ✅ View all analytics
- ✅ View all reports
- ✅ Export data

**Settings:**
- ❌ Manage company settings (only Owner)
- ✅ View audit log
- ❌ Manage integrations (only Owner)

---

### Manager Role

**Scope:** Own department/team

**Organization:**
- ❌ Create/Update/Delete departments
- ❌ Create/Update/Delete positions

**Minions:**
- ❌ Create/Update/Delete minions
- ✅ View own team minions
- ✅ View team minion profiles
- ❌ Modify capabilities
- ❌ Assign position

**Work:**
- ✅ Create goal (in department)
- ✅ Update goal (own goals only)
- ✅ Create project
- ✅ Update project
- ✅ Create work unit
- ✅ Update work unit
- ✅ Assign work (to own team)
- ✅ Reassign work (own team)
- ❌ Cancel work (Admin+ only)

**Reviews:**
- ✅ Approve deliverable (own team)
- ✅ Reject deliverable (own team)
- ✅ Request revision (own team)
- ❌ Review outside team

**Analytics:**
- ✅ View team analytics
- ✅ View team reports
- ✅ Export team data

---

### Viewer Role

**Read-Only Access:**
- ✅ View company profile
- ✅ View organization structure
- ✅ View all minions (profiles only)
- ✅ View all projects
- ✅ View all work units
- ✅ View all goals
- ✅ View dashboard
- ✅ View analytics
- ✅ View reports

**Restrictions:**
- ❌ Cannot create anything
- ❌ Cannot update anything
- ❌ Cannot delete anything
- ❌ Cannot assign work
- ❌ Cannot review work
- ❌ Cannot access settings

---

## Permission Matrix

| Action | Owner | Admin | Manager | Viewer |
|--------|-------|-------|---------|--------|
| **Organization** |
| Create Department | ✅ | ✅ | ❌ | ❌ |
| Delete Department | ✅ | ❌ | ❌ | ❌ |
| **Minions** |
| Create Minion | ✅ | ✅ | ❌ | ❌ |
| Delete Minion | ✅ | ❌ | ❌ | ❌ |
| **Work** |
| Create Goal | ✅ | ✅ | ✅ | ❌ |
| Create Work Unit | ✅ | ✅ | ✅ | ❌ |
| Assign Work | ✅ | ✅ | ✅* | ❌ |
| Cancel Work | ✅ | ✅ | ❌ | ❌ |
| **Reviews** |
| Approve Work | ✅ | ✅ | ✅* | ❌ |
| **Settings** |
| Manage Settings | ✅ | ❌ | ❌ | ❌ |
| View Audit Log | ✅ | ✅ | ❌ | ❌ |

\* = Own department/team only

---

## Default Assignments

**Company Owner:**
- Auto-assigned Owner role
- Cannot be removed

**Company Creators:**
- Given Admin role by Owner
- Can be downgraded

**New Members:**
- Given Viewer role by default
- Upgraded by Admin/Owner

---

## Multi-Role Support

Users can have different roles in different companies:

```json
{
  "user_id": "uuid",
  "roles": [
    {
      "company_id": "uuid1",
      "role": "Owner"
    },
    {
      "company_id": "uuid2",
      "role": "Admin"
    },
    {
      "company_id": "uuid3",
      "role": "Viewer"
    }
  ]
}
```

---

## Department-Level Permissions

Managers have permissions scoped to their department:

```json
{
  "user_id": "uuid",
  "role": "Manager",
  "company_id": "uuid",
  "departments": ["Engineering", "Product"]
}
```

---

## Permission Checks

**Backend Implementation:**

```typescript
async function checkPermission(
  userId: string,
  companyId: string,
  action: string,
  resourceId?: string
): Promise<boolean> {
  const userRole = await getUserRole(userId, companyId);
  const permissions = getRolePermissions(userRole);
  
  if (permissions.includes(action)) {
    // Check resource-level permissions if needed
    if (resourceId) {
      return checkResourceAccess(userId, resourceId);
    }
    return true;
  }
  
  return false;
}
```

---

## API Authorization

**Every API endpoint should check:**

```
1. User is authenticated
2. User has access to company
3. User has permission for action
4. Resource belongs to company
5. Resource is not deleted
```

---

## Audit Trail

All permission-based actions logged:

```json
{
  "user_id": "uuid",
  "action": "CREATE_MINION",
  "resource_type": "minion",
  "resource_id": "uuid",
  "allowed": true,
  "timestamp": "2026-06-12T10:30:00Z",
  "ip_address": "string"
}
```

---

## Super Admin (Optional Future)

For platform-wide administration:

- View all companies
- Access all users
- Reset passwords
- Emergency operations

**Not needed for hackathon.**

