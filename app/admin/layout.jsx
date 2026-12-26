import AdminLayout from "@/components/admin/AdminLayout";

export const metadata = {
    title: "Meridian Market — Admin Console",
    description: "Meridian Market multi-vendor operations and revenue analytics console.",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <AdminLayout>
                {children}
            </AdminLayout>
        </>
    );
}
