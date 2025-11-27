export interface SumsubThemeConfig {
    universal?: {
        colors?: {
            [key: string]: string;
        };
        metrics?: {
            [key: string]: number;
        };
        fonts?: {
            assets?: {
                name: string;
                file: string;
            }[];
            [key: string]: {
                fontName?: string;
                fontSize?: number;
                fontWeight?: string | number;
            } | {
                name: string;
                file: string;
            }[] | undefined;
        };
    };
    ios?: {
        colors?: { [key: string]: string };
        metrics?: { [key: string]: number };
        fonts?: { [key: string]: any };
    };
    android?: {
        colors?: { [key: string]: string };
        metrics?: { [key: string]: number };
        fonts?: { [key: string]: any };
    };
}

export const appTheme = {
    universal: {
        colors: {
            backgroundCommon: "#FFFFFF",
            backgroundNeutral: "#FFFFFF",
            primaryButtonBackground: "#523D8F",
            primaryButtonBackgroundHighlighted: "#6B52A3",
            primaryButtonBackgroundDisabled: "#E0E0E0",
            primaryButtonContent: "#FFFFFF",
            primaryButtonContentHighlighted: "#FFFFFF",
            primaryButtonContentDisabled: "#999999",
            contentStrong: "#000000",
            contentNeutral: "#666666",
            secondaryButtonBackground: "transparent",
            secondaryButtonBackgroundHighlighted: "#E8E8E8",
            secondaryButtonBackgroundDisabled: "transparent",
            secondaryButtonContent: "#523D8F",
            secondaryButtonContentHighlighted: "#523D8F",
            secondaryButtonContentDisabled: "#999999",
        },
        metrics: {
            buttonHeight: 70,
            buttonCornerRadius: 28,
        },
        fonts: {
            assets: [
                {
                    name: "Rubik-Regular",
                    file: "@/assets/fonts/Rubik-Regular.ttf"
                },
                {
                    name: "Rubik-Bold",
                    file: "@/assets/fonts/Rubik-Bold.ttf"
                }
            ],
            body: {
                fontName: "Rubik-Regular",
                fontSize: 16,
            },
            caption: {
                fontName: "Rubik-Regular",
                fontSize: 12,
            },
            headline1: {
                fontName: "Rubik-Bold",
                fontSize: 28,
            },
            headline2: {
                fontName: "Rubik-SemiBold",
                fontSize: 22,
            },
            subtitle1: {
                fontName: "Rubik-Medium",
                fontSize: 18,
            },
            subtitle2: {
                fontName: "Rubik-Medium",
                fontSize: 14,
            },
            button: {
                fontName: "Rubik-SemiBold",
                fontSize: 16,
            }
        }
    }
};

export interface SumsubSDKConfig {
    locale?: 'pt' | 'en' | 'es' | 'de' | 'fr' | 'it' | 'ja' | 'ko' | 'ru' | 'zh';
    theme?: SumsubThemeConfig;
}

export const defaultSumsubConfig: SumsubSDKConfig = {
    locale: 'en',
    theme: appTheme,
};

export type CompleteSumsubConfig = SumsubSDKConfig;
export const lightTheme = appTheme;
export const darkTheme = appTheme;
export const customBrandTheme = appTheme;
