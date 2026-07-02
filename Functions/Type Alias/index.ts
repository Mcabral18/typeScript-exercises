export type SupportResponse = (name: string) => string;

export const greetCustomer: SupportResponse = (name: string) => {
    return `Hello ${name}, welcome to Support.ai! How can I assist you today?`;
};

export const farewellCustomer: SupportResponse = (name: string) => {
    return `Goodbye ${name}, have a great day!`;
};