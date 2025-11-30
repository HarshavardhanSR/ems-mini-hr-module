import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { Navbar } from "@/components/Navbar";
import { DashboardStats } from "@/components/DashboardStats";
import { EmployeeTable } from "@/components/EmployeeTable";
import { EmployeeForm } from "@/components/EmployeeForm";
import { SearchBar } from "@/components/SearchBar";
import { Pagination } from "@/components/Pagination";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { toast } from "sonner";

interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  salary: number;
}

const ITEMS_PER_PAGE = 10;

const Index = () => {
  const { user } = useAuth();
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [filteredEmployees, setFilteredEmployees] = useState<Employee[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      fetchEmployees();
    }
  }, [user]);

  useEffect(() => {
    filterEmployees();
  }, [employees, searchQuery, departmentFilter]);

  const fetchEmployees = async () => {
    const { data, error } = await supabase
      .from("employees")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      toast.error("Failed to fetch employees");
      return;
    }

    setEmployees(data || []);
  };

  const filterEmployees = () => {
    let filtered = employees;

    if (searchQuery) {
      filtered = filtered.filter(
        (emp) =>
          emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          emp.email.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (departmentFilter !== "All") {
      filtered = filtered.filter((emp) => emp.department === departmentFilter);
    }

    setFilteredEmployees(filtered);
    setCurrentPage(1);
  };

  const handleAddEmployee = async (data: Omit<Employee, "id">) => {
    if (!user) return;
    
    setIsLoading(true);
    const { error } = await supabase.from("employees").insert([{ ...data, user_id: user.id }]);

    if (error) {
      if (error.message.includes("duplicate key")) {
        toast.error("An employee with this email already exists");
      } else {
        toast.error("Failed to add employee");
      }
      setIsLoading(false);
      return;
    }

    toast.success("Employee added successfully");
    setIsFormOpen(false);
    setIsLoading(false);
    fetchEmployees();
  };

  const handleUpdateEmployee = async (data: Omit<Employee, "id">) => {
    if (!editingEmployee) return;

    setIsLoading(true);
    const { error } = await supabase
      .from("employees")
      .update(data)
      .eq("id", editingEmployee.id);

    if (error) {
      if (error.message.includes("duplicate key")) {
        toast.error("An employee with this email already exists");
      } else {
        toast.error("Failed to update employee");
      }
      setIsLoading(false);
      return;
    }

    toast.success("Employee updated successfully");
    setEditingEmployee(null);
    setIsLoading(false);
    fetchEmployees();
  };

  const handleDeleteEmployee = async (id: string) => {
    const { error } = await supabase.from("employees").delete().eq("id", id);

    if (error) {
      toast.error("Failed to delete employee");
      return;
    }

    toast.success("Employee deleted successfully");
    fetchEmployees();
  };

  const getDepartmentCounts = () => {
    return employees.reduce((acc, emp) => {
      acc[emp.department] = (acc[emp.department] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
  };

  const paginatedEmployees = filteredEmployees.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const totalPages = Math.ceil(filteredEmployees.length / ITEMS_PER_PAGE);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Employee Management Dashboard</h1>
          <p className="text-muted-foreground">Manage your workforce efficiently</p>
        </div>

        <DashboardStats
          totalEmployees={employees.length}
          departmentCounts={getDepartmentCounts()}
        />

        {(isFormOpen || editingEmployee) ? (
          <EmployeeForm
            initialData={editingEmployee || undefined}
            onSubmit={editingEmployee ? handleUpdateEmployee : handleAddEmployee}
            onCancel={() => {
              setIsFormOpen(false);
              setEditingEmployee(null);
            }}
            isLoading={isLoading}
          />
        ) : (
          <>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold">Employee List</h2>
              <Button onClick={() => setIsFormOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Add Employee
              </Button>
            </div>

            <SearchBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              departmentFilter={departmentFilter}
              onDepartmentChange={setDepartmentFilter}
            />

            <EmployeeTable
              employees={paginatedEmployees}
              onEdit={setEditingEmployee}
              onDelete={handleDeleteEmployee}
            />

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </main>
    </div>
  );
};

export default Index;
