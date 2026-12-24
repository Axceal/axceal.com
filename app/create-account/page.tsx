"use client";
import { Suspense } from "react";
import { SvgText } from "../components/text/SvgText";
import { SvgInput } from "../components/text/SvgInput";
import { PasswordConstraints } from "../components/form/PasswordConstraints";
import { RightArrow } from "@/app/components/icons/action/RightArrow";
import { OtpSection } from "../components/form/OtpSection";
import { AnimatedPasswordField } from "../components/form/AnimatedPasswordField";
import { motion, AnimatePresence } from "framer-motion";
import { useCreateAccountForm } from "./hooks/useCreateAccountForm";
import { elideEmail } from "@/lib/format";
import { Squircle } from "../components/layout/Squircle";

const LAYOUT_ID = "create-account-indicator";

function CreateAccountForm() {
    const {
        email, setEmail,
        otp,
        password, setPassword,
        rePassword, setRePassword,
        activeField,
        focusedOtpIdx, setFocusedOtpIdx,
        showPassword, setShowPassword,
        showRePassword, setShowRePassword,
        sendingOtp,
        otpSent,
        submitting,
        verifyingOtp,
        message,
        otpWrapRef,
        handleSendOtp,
        handleOtpChange,
        handleOtpKeyDown,
        handleSubmit,
        handleFocus,
        handleBlur,
        isLengthValid,
        hasSpecialChar,
        hasUpper,
        hasDigit,
        hasAnyConstraint,
        otpVerified,
        passwordValid,
        emailExists,
        emailExistsFor,
        handleOtpLogin,
        handleForgotPassword,
        otpLoginInProgress,
        resendCountdown,
        isFocused,
    } = useCreateAccountForm();

    return (
        <main className="flex-1 flex items-center justify-center">
            <form
                onSubmit={handleSubmit}
                className="relative flex flex-col items-center gap-5 w-[min(100vw-2rem,320px)]"
            >
                <div className="flex items-center gap-3 self-start mb-2">
                    <div className="w-[8px] h-[8px] bg-[#aaaaaa] rounded-full shrink-0" aria-hidden />
                    <SvgText
                        text="Creating Axceal Account"
                        weight="600"
                        height={20}
                        className="text-[#1e1e1e]"
                    />
                </div>

                {/* Email + Send OTP */}
                <div className="w-full flex flex-col gap-2">
                    <div className="w-full relative">
                        {activeField === "email" && isFocused && (
                            <motion.div
                                layoutId={LAYOUT_ID}
                                className={`absolute -top-[2.5px] left-1/2 -translate-x-1/2 w-[40px] h-[2.5px] rounded-full pointer-events-none z-10 ${message?.kind === "error" ? "bg-[#ff0000]" : "bg-[#0000f4]"}`}
                                transition={{ type: "spring", stiffness: 280, damping: 28 }}
                            />
                        )}
                        <SvgInput
                            id="create-account-email"
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={setEmail}
                            weight="500"
                            height={18}
                            align="center"
                            readOnly={otpVerified}
                            className={`w-full bg-[#f1f1f1] border-[1.5px] border-[#d9d9d9] text-[#1e1e1e] rounded-full pl-8 pr-[5px] py-1 transition-all ${otpVerified ? "opacity-60 cursor-not-allowed" : ""}`}
                            onFocus={() => handleFocus("email")}
                            onBlur={handleBlur}
                            rightSlot={
                                <button
                                    type="button"
                                    id="send-otp-btn"
                                    onClick={handleSendOtp}
                                    disabled={sendingOtp || otpVerified}
                                    className="bg-[#0000f4] rounded-full aspect-square h-[42px] cursor-pointer hover:opacity-90 transition-opacity shrink-0 flex items-center justify-center disabled:opacity-60 disabled:cursor-not-allowed disabled:bg-[#aaaaaa]"
                                >
                                    <RightArrow className="text-white ml-1 w-[10px] h-auto" />
                                </button>
                            }
                        />
                    </div>
                    {!emailExists && message?.field === "email" && (
                        <SvgText text={message.text} weight="500" align="center" height={14} className="text-[#ff0000] self-center" />
                    )}
                </div>

                <OtpSection
                    otpSent={otpSent}
                    otp={otp}
                    activeField={activeField}
                    focusedOtpIdx={focusedOtpIdx}
                    handleOtpChange={handleOtpChange}
                    handleOtpKeyDown={handleOtpKeyDown}
                    onDigitFocus={(i) => { handleFocus("otp"); setFocusedOtpIdx(i); }}
                    onDigitBlur={handleBlur}
                    sendingOtp={sendingOtp}
                    email={email}
                    handleSendOtp={handleSendOtp}
                    message={message}
                    layoutId={LAYOUT_ID}
                    otpIdPrefix="otp-digit"
                    otpKeyPrefix="otp"
                    gapClass="gap-2 sm:gap-2"
                    otpWrapRef={otpWrapRef}
                    resendCountdown={resendCountdown}
                    isFocused={isFocused}
                    disabled={otpVerified}
                    verified={otpVerified}
                />
                {message?.field === "otp" && (
                    <SvgText text={message.text} align="center" weight="500" height={14} className="text-[#ff0000] self-center -mt-3" />
                )}

                {emailExists && (
                    <div className="w-full flex flex-col items-stretch gap-[10px] mt-2">
                        <Squircle borderRadius={16} borderWidth={1.5} borderColor="#d9d9d9" smoothing={50} className="w-full bg-[#f1f1f1] py-8 px-6 flex flex-col items-center gap-2">
                            <SvgText
                                text="Account already exists for"
                                weight="600"
                                height={16}
                                className="text-[#1e1e1e]"
                            />
                            <SvgText
                                text={elideEmail(emailExistsFor)}
                                weight="600"
                                height={16}
                                className="text-[#0000f4]"
                            />
                        </Squircle>
                        <div className="w-full flex items-center justify-between">
                            <button
                                type="button"
                                onClick={handleOtpLogin}
                                disabled={otpLoginInProgress}
                                className="h-[50px] px-[26px] bg-[#0000f4] rounded-full flex items-center justify-center flex-shrink-0 cursor-pointer hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                <SvgText
                                    text={otpLoginInProgress ? "in..." : "Login"}
                                    weight="600"
                                    height={16}
                                    className="text-white"
                                />
                            </button>
                            <span className="w-[10px] h-[10px] rounded-full bg-[#aaaaaa] flex-shrink-0" aria-hidden />
                            <button
                                type="button"
                                onClick={handleForgotPassword}
                                className="h-[50px] px-[20px] bg-[#ffffff] border-[2px] border-[#f1f1f1] rounded-full flex items-center justify-center flex-shrink-0 cursor-pointer hover:opacity-90 transition-opacity"
                            >
                                <SvgText text="Forgot Password" weight="600" height={16} className="text-[#0000f4]" />
                            </button>
                        </div>
                    </div>
                )}

                {!emailExists && (<>
                    <AnimatedPasswordField
                        show={otpVerified}
                        id="create-account-password"
                        placeholder="Password"
                        value={password}
                        onChange={setPassword}
                        shown={showPassword}
                        onToggle={() => setShowPassword(s => !s)}
                        activeField={activeField}
                        fieldName="password"
                        onFocus={() => handleFocus("password")}
                        onBlur={handleBlur}
                        layoutId={LAYOUT_ID}
                        message={message}
                        isFocused={isFocused}
                    />
                    {otpVerified && message?.field === "password" && (
                        <SvgText text={message.text} weight="500" align="center" height={14} className="text-[#ff0000] self-center -mt-3" />
                    )}

                    {/* Password constraints */}
                    <AnimatePresence initial={false}>
                        {otpVerified && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="flex flex-col items-center w-full mt-[-10px] overflow-hidden"
                            >
                                <PasswordConstraints
                                    passwordLength={password.length}
                                    isLengthValid={isLengthValid}
                                    hasSpecialChar={hasSpecialChar}
                                    hasUpper={hasUpper}
                                    hasDigit={hasDigit}
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <AnimatedPasswordField
                        show={passwordValid}
                        id="create-account-repassword"
                        placeholder="Re-Enter Password"
                        value={rePassword}
                        onChange={setRePassword}
                        shown={showRePassword}
                        onToggle={() => setShowRePassword(s => !s)}
                        activeField={activeField}
                        fieldName="repassword"
                        onFocus={() => handleFocus("repassword")}
                        onBlur={handleBlur}
                        layoutId={LAYOUT_ID}
                        message={message}
                        isFocused={isFocused}
                    />
                    {passwordValid && message?.field === "repassword" && (
                        <SvgText text={message.text} weight="500" height={14} align="center" className="text-[#ff0000] self-center" />
                    )}

                    {/* General (network/server) errors only */}
                    <div className="flex items-center justify-center text-center empty:hidden min-h-[16px]">
                        {message && !message.field && (
                            <SvgText
                                text={message.text}
                                weight="600"
                                height={12}
                                className={message.kind === "error" ? "text-[#ff0000]" : "text-[#0000f4]"}
                            />
                        )}
                    </div>

                    {otpSent && (
                        <button
                            id="create-account-submit"
                            type="submit"
                            disabled={submitting || verifyingOtp || (!otpVerified && otp.join("").length !== 4)}
                            className="w-fit rounded-full px-8 py-4.5 cursor-pointer flex justify-center group transition-colors border-[1.5px] border-[#d9d9d9] max-md:border-transparent hover:border-transparent active:border-[#d9d9d9] max-md:active:border-[#d9d9d9] disabled:border-[#d9d9d9] max-md:disabled:border-[#d9d9d9] disabled:hover:border-[#d9d9d9] max-md:disabled:hover:border-[#d9d9d9] bg-[#f1f1f1] max-md:bg-[#0000f4] hover:bg-[#0000f4] active:bg-[#f1f1f1] max-md:active:bg-[#f1f1f1] disabled:bg-[#f1f1f1] max-md:disabled:bg-[#f1f1f1] disabled:hover:bg-[#f1f1f1] max-md:disabled:hover:bg-[#f1f1f1] disabled:cursor-not-allowed"
                        >
                            <SvgText
                                text={
                                    !otpVerified
                                        ? (verifyingOtp ? "Verifying..." : "Verify")
                                        : (submitting ? "Saving..." : "Create Account")
                                }
                                weight="600"
                                height={16}
                                className="text-[#aaaaaa] max-md:text-white group-hover:text-white group-active:text-[#aaaaaa] max-md:group-active:text-[#aaaaaa] group-disabled:text-[#aaaaaa] max-md:group-disabled:text-[#aaaaaa] group-disabled:group-hover:text-[#aaaaaa] max-md:group-disabled:group-hover:text-[#aaaaaa]"
                            />
                        </button>
                    )}
                </>)}
            </form>
        </main>
    );
}

export default function CreateAccountPage() {
    return (
        <Suspense>
            <CreateAccountForm />
        </Suspense>
    );
}
