declare class EmailService {
    private transporter;
    constructor();
    sendOTPMail(to: string, otp: string | number): Promise<void>;
    sendResetSuccessMail(to: string): Promise<void>;
}
export declare const emailService: EmailService;
export {};
//# sourceMappingURL=emailService.d.ts.map