// import React, { useState } from 'react';
// import { Plus, Edit, Trash2, Shield, ShieldCheck, ShieldAlert, Eye, EyeOff } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
// import { Switch } from '@/components/ui/switch';
// import { Badge } from '@/components/ui/badge';
// import { useAuth } from '@/contexts/AuthContext';
// import { User, UserRole } from '@/types';
// import ConfirmDialog from '@/components/ui/ConfirmDialog';
// import { cn } from '@/lib/utils';

// const UsersPage: React.FC = () => {
//   const { users, createUser, updateUser, deleteUser, toggleUserActive, canManageUsers } = useAuth();
//   const [showAddUser, setShowAddUser] = useState(false);
//   const [editingUser, setEditingUser] = useState<User | null>(null);
//   const [deleteUserId, setDeleteUserId] = useState<string | null>(null);
//   const [showPasswords, setShowPasswords] = useState<Record<string, boolean>>({});

//   // Form state
//   const [formData, setFormData] = useState({
//     username: '',
//     email: '',
//     password: '',
//     role: 'subadmin' as UserRole,
//   });

//   if (!canManageUsers()) {
//     return (
//       <div className="flex items-center justify-center min-h-[50vh]">
//         <Card className="glass-card max-w-md">
//           <CardContent className="py-12 text-center">
//             <ShieldAlert className="h-12 w-12 text-destructive mx-auto mb-4" />
//             <h2 className="text-xl font-bold mb-2">Access Denied</h2>
//             <p className="text-muted-foreground">
//               You don't have permission to manage users. Only superadmins can access this page.
//             </p>
//           </CardContent>
//         </Card>
//       </div>
//     );
//   }

//   const handleCreateUser = () => {
//     const success = createUser({
//       username: formData.username,
//       email: formData.email,
//       password: formData.password,
//       role: formData.role,
//       isActive: true,
//     });

//     if (success) {
//       setShowAddUser(false);
//       setFormData({ username: '', email: '', password: '', role: 'subadmin' });
//     }
//   };

//   const handleUpdateUser = () => {
//     if (!editingUser) return;

//     updateUser(editingUser.id, {
//       username: formData.username,
//       email: formData.email,
//       password: formData.password,
//       role: formData.role,
//     });

//     setEditingUser(null);
//     setFormData({ username: '', email: '', password: '', role: 'subadmin' });
//   };

//   const handleDelete = () => {
//     if (deleteUserId) {
//       deleteUser(deleteUserId);
//       setDeleteUserId(null);
//     }
//   };

//   const openEditDialog = (user: User) => {
//     setEditingUser(user);
//     setFormData({
//       username: user.username,
//       email: user.email,
//       password: user.password,
//       role: user.role,
//     });
//   };

//   const getRoleIcon = (role: UserRole) => {
//     switch (role) {
//       case 'superadmin': return <ShieldCheck className="h-4 w-4" />;
//       case 'admin': return <Shield className="h-4 w-4" />;
//       default: return <Shield className="h-4 w-4" />;
//     }
//   };

//   const getRoleBadgeVariant = (role: UserRole) => {
//     switch (role) {
//       case 'superadmin': return 'default';
//       case 'admin': return 'secondary';
//       default: return 'outline';
//     }
//   };

//   return (
//     <div className="space-y-6">
//       <div className="flex items-center justify-between">
//         <h1 className="text-2xl font-display font-bold">User Management</h1>
//         <Button onClick={() => setShowAddUser(true)} className="btn-berry">
//           <Plus className="mr-2 h-4 w-4" />
//           Add User
//         </Button>
//       </div>

//       {/* Security Warning */}
//       <Card className="border-yellow-500/50 bg-yellow-500/10">
//         <CardContent className="py-4">
//           <p className="text-sm text-yellow-600 dark:text-yellow-400">
//             <strong>⚠️ Demo Mode:</strong> Passwords are stored in localStorage for demonstration purposes only. 
//             In a production environment, never store passwords in plain text.
//           </p>
//         </CardContent>
//       </Card>

//       {/* Users List */}
//       <div className="grid gap-4">
//         {users.map((user) => (
//           <Card key={user.id} className={cn('glass-card', !user.isActive && 'opacity-60')}>
//             <CardContent className="py-4">
//               <div className="flex items-center justify-between">
//                 <div className="flex items-center gap-4">
//                   <div className={cn(
//                     'w-12 h-12 rounded-full flex items-center justify-center',
//                     user.role === 'superadmin' ? 'bg-primary/20' : 'bg-muted'
//                   )}>
//                     {getRoleIcon(user.role)}
//                   </div>
//                   <div>
//                     <div className="flex items-center gap-2">
//                       <span className="font-medium">{user.username}</span>
//                       <Badge variant={getRoleBadgeVariant(user.role)}>
//                         {user.role}
//                       </Badge>
//                       {!user.isActive && (
//                         <Badge variant="destructive">Inactive</Badge>
//                       )}
//                     </div>
//                     <p className="text-sm text-muted-foreground">{user.email}</p>
//                     <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
//                       <span>Password:</span>
//                       {showPasswords[user.id] ? (
//                         <span className="font-mono">{user.password}</span>
//                       ) : (
//                         <span>••••••••</span>
//                       )}
//                       <Button
//                         variant="ghost"
//                         size="icon"
//                         className="h-5 w-5"
//                         onClick={() => setShowPasswords(prev => ({ ...prev, [user.id]: !prev[user.id] }))}
//                       >
//                         {showPasswords[user.id] ? (
//                           <EyeOff className="h-3 w-3" />
//                         ) : (
//                           <Eye className="h-3 w-3" />
//                         )}
//                       </Button>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="flex items-center gap-2">
//                   {user.role !== 'superadmin' && (
//                     <>
//                       <Switch
//                         checked={user.isActive}
//                         onCheckedChange={() => toggleUserActive(user.id)}
//                       />
//                       <Button
//                         variant="ghost"
//                         size="icon"
//                         onClick={() => openEditDialog(user)}
//                       >
//                         <Edit className="h-4 w-4" />
//                       </Button>
//                       <Button
//                         variant="ghost"
//                         size="icon"
//                         className="text-destructive"
//                         onClick={() => setDeleteUserId(user.id)}
//                       >
//                         <Trash2 className="h-4 w-4" />
//                       </Button>
//                     </>
//                   )}
//                 </div>
//               </div>
//             </CardContent>
//           </Card>
//         ))}
//       </div>

//       {/* Add/Edit User Dialog */}
//       <Dialog 
//         open={showAddUser || !!editingUser} 
//         onOpenChange={(open) => {
//           if (!open) {
//             setShowAddUser(false);
//             setEditingUser(null);
//             setFormData({ username: '', email: '', password: '', role: 'subadmin' });
//           }
//         }}
//       >
//         <DialogContent className="glass-card">
//           <DialogHeader>
//             <DialogTitle>{editingUser ? 'Edit User' : 'Add New User'}</DialogTitle>
//           </DialogHeader>
//           <div className="space-y-4">
//             <div>
//               <Label htmlFor="username">Username</Label>
//               <Input
//                 id="username"
//                 value={formData.username}
//                 onChange={(e) => setFormData(prev => ({ ...prev, username: e.target.value }))}
//               />
//             </div>
//             <div>
//               <Label htmlFor="email">Email</Label>
//               <Input
//                 id="email"
//                 type="email"
//                 value={formData.email}
//                 onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
//               />
//             </div>
//             <div>
//               <Label htmlFor="password">Password</Label>
//               <Input
//                 id="password"
//                 type="text"
//                 value={formData.password}
//                 onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
//               />
//             </div>
//             <div>
//               <Label htmlFor="role">Role</Label>
//               <Select
//                 value={formData.role}
//                 onValueChange={(value) => setFormData(prev => ({ ...prev, role: value as UserRole }))}
//               >
//                 <SelectTrigger>
//                   <SelectValue />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="admin">Admin</SelectItem>
//                   <SelectItem value="subadmin">Subadmin</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//           </div>
//           <DialogFooter>
//             <Button 
//               variant="outline" 
//               onClick={() => {
//                 setShowAddUser(false);
//                 setEditingUser(null);
//               }}
//             >
//               Cancel
//             </Button>
//             <Button 
//               onClick={editingUser ? handleUpdateUser : handleCreateUser}
//               className="btn-berry"
//             >
//               {editingUser ? 'Update' : 'Create'}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       {/* Delete Confirmation */}
//       <ConfirmDialog
//         open={!!deleteUserId}
//         onOpenChange={(open) => !open && setDeleteUserId(null)}
//         title="Delete User?"
//         description="This action cannot be undone. The user will be permanently deleted."
//         confirmLabel="Delete"
//         onConfirm={handleDelete}
//         variant="destructive"
//       />
//     </div>
//   );
// };

// export default UsersPage;






import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Shield, ShieldCheck, Eye, EyeOff, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { User, UserRole } from '@/types';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import { cn } from '@/lib/utils';

const UsersPage: React.FC = () => {
  const { users, createUser, updateUser, deleteUser, toggleUserActive, canManageUsers, fetchUsers } = useAuth();
  const [showAddUser, setShowAddUser] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [deleteUserId, setDeleteUserId] = useState<string | null>(null);
  const [showPasswords, setShowPasswords] = useState<Record<string, boolean>>({});

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'subadmin' as UserRole,
  });

  useEffect(() => {
    if (canManageUsers()) {
      fetchUsers();
    }
  }, [canManageUsers]);

  const resetForm = () => {
    setFormData({ username: '', email: '', password: '', role: 'subadmin' });
  };

  const handleCreateUser = async () => {
    const success = await createUser({
      username: formData.username,
      email: formData.email,
      password: formData.password,
      role: formData.role,
      isActive: true,
    });

    if (success) {
      setShowAddUser(false);
      resetForm();
    }
  };

  const handleUpdateUser = async () => {
    if (!editingUser) return;

    const payload: Partial<User> = {
      username: formData.username,
      email: formData.email,
      role: formData.role,
    };
    // Only include password if it's changed
    if (formData.password) {
      payload.password = formData.password;
    }

    const success = await updateUser(editingUser._id, payload);

    if (success) {
      setEditingUser(null);
      resetForm();
    }
  };

  const handleDelete = async () => {
    if (deleteUserId) {
      await deleteUser(deleteUserId);
      setDeleteUserId(null);
    }
  };

  const openEditDialog = (user: User) => {
    setEditingUser(user);
    setFormData({
      username: user.username,
      email: user.email,
      password: '', // Clear password for security
      role: user.role,
    });
  };

  const getRoleIcon = (role: UserRole) => {
    switch (role) {
      case 'superadmin': return <ShieldCheck className="h-5 w-5 text-primary" />;
      case 'admin': return <Shield className="h-5 w-5 text-muted-foreground" />;
      default: return <Shield className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getRoleBadgeVariant = (role: UserRole) => {
    switch (role) {
      case 'superadmin': return 'default';
      case 'admin': return 'secondary';
      default: return 'outline';
    }
  };

  if (!canManageUsers()) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Card className="glass-card max-w-md">
          <CardContent className="py-12 text-center">
            <ShieldAlert className="h-12 w-12 text-destructive mx-auto mb-4" />
            <h2 className="text-xl font-bold mb-2">Access Denied</h2>
            <p className="text-muted-foreground">
              You don't have permission to manage users.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-display font-bold">User Management</h1>
        <Button onClick={() => { resetForm(); setShowAddUser(true); }} className="btn-berry">
          <Plus className="mr-2 h-4 w-4" />
          Add User
        </Button>
      </div>

      <div className="grid gap-4">
        {users.map((user) => (
          <Card key={user._id} className={cn('glass-card', !user.isActive && 'opacity-60')}>
            <CardContent className="py-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center bg-muted/50">
                    {getRoleIcon(user.role)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium">{user.username}</span>
                      <Badge variant={getRoleBadgeVariant(user.role)}>{user.role}</Badge>
                      {!user.isActive && <Badge variant="destructive">Inactive</Badge>}
                    </div>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  {user.role !== 'superadmin' && (
                    <>
                      <Switch
                        checked={user.isActive}
                        onCheckedChange={() => toggleUserActive(user._id)}
                        aria-label={`Toggle status for ${user.username}`}
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => openEditDialog(user)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive hover:text-destructive"
                        onClick={() => setDeleteUserId(user._id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog
        open={showAddUser || !!editingUser}
        onOpenChange={(open) => {
          if (!open) {
            setShowAddUser(false);
            setEditingUser(null);
            resetForm();
          }
        }}
      >
        <DialogContent className="glass-card">
          <DialogHeader>
            <DialogTitle>{editingUser ? 'Edit User' : 'Add New User'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                value={formData.username}
                onChange={(e) => setFormData(prev => ({ ...prev, username: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="text"
                value={formData.password}
                onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                placeholder={editingUser ? "Leave blank to keep current password" : "Required"}
              />
            </div>
            <div>
              <Label htmlFor="role">Role</Label>
              <Select
                value={formData.role}
                onValueChange={(value) => setFormData(prev => ({ ...prev, role: value as UserRole }))}
                disabled={editingUser?.role === 'superadmin'}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="subadmin">Subadmin</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowAddUser(false);
                setEditingUser(null);
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={editingUser ? handleUpdateUser : handleCreateUser}
              className="btn-berry"
            >
              {editingUser ? 'Update User' : 'Create User'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={!!deleteUserId}
        onOpenChange={(open) => !open && setDeleteUserId(null)}
        title="Delete User?"
        description="This action cannot be undone. The user will be permanently deleted."
        confirmLabel="Delete"
        onConfirm={handleDelete}
        variant="destructive"
      />
    </div>
  );
};

export default UsersPage;