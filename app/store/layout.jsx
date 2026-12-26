import StoreLayout from "@/components/store/StoreLayout";

export const metadata = {
    title: "Meridian Market — Vendor Dashboard",
    description: "Meridian Market seller inventory, orders, and earnings dashboard.",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <StoreLayout>
                {children}
            </StoreLayout>
        </>
    );
}
