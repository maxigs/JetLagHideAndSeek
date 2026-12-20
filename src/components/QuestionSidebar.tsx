import { useStore } from "@nanostores/react";

import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar-l";
import { useIsMobile } from "@/hooks/use-mobile";
import { useT } from "@/i18n";
import {
    autoSave,
    isLoading,
    questions,
    save,
    triggerLocalRefresh,
} from "@/lib/context";
import { questionMenuOpen } from "@/lib/mobile";
import { roomGame } from "@/lib/room-game";

import { AddQuestionDialog } from "./AddQuestionDialog";
import {
    MatchingQuestionComponent,
    MeasuringQuestionComponent,
    RadiusQuestionComponent,
    TentacleQuestionComponent,
    ThermometerQuestionComponent,
} from "./QuestionCards";

export const QuestionSidebar = () => {
    useStore(triggerLocalRefresh);
    const $questions = useStore(questions);
    const $autoSave = useStore(autoSave);
    const $isLoading = useStore(isLoading);
    const t = useT();
    const isMobile = useIsMobile();
    // Hiders in a game room answer the seekers' questions, they don't add any
    const isHider = useStore(roomGame)?.team === "hiders";

    return (
        <Sidebar>
            <div className="flex items-center justify-between">
                <h2 className="mx-2 mt-2 rounded-md bg-primary px-3 py-2 font-display text-2xl font-black uppercase tracking-tight text-primary-foreground">
                    {t.questions.sidebar.title}
                </h2>
            </div>
            <SidebarContent>
                {isHider && $questions.length === 0 && (
                    <p className="p-4 text-sm text-muted-foreground">
                        {t.mobile.room.game.noQuestions}
                    </p>
                )}
                {$questions.map((question) => {
                    switch (question.id) {
                        case "radius":
                            return (
                                <RadiusQuestionComponent
                                    data={question.data}
                                    key={question.key}
                                    questionKey={question.key}
                                />
                            );
                        case "thermometer":
                            return (
                                <ThermometerQuestionComponent
                                    data={question.data}
                                    key={question.key}
                                    questionKey={question.key}
                                />
                            );
                        case "tentacles":
                            return (
                                <TentacleQuestionComponent
                                    data={question.data}
                                    key={question.key}
                                    questionKey={question.key}
                                />
                            );
                        case "matching":
                            return (
                                <MatchingQuestionComponent
                                    data={question.data}
                                    key={question.key}
                                    questionKey={question.key}
                                />
                            );
                        case "measuring":
                            return (
                                <MeasuringQuestionComponent
                                    data={question.data}
                                    key={question.key}
                                    questionKey={question.key}
                                />
                            );
                        default:
                            return null;
                    }
                })}
            </SidebarContent>
            <SidebarGroup>
                <SidebarGroupContent>
                    <SidebarMenu data-tutorial-id="add-questions-buttons">
                        <SidebarMenuItem hidden={isHider}>
                            {isMobile ? (
                                // Phones use the full-screen question menu
                                <SidebarMenuButton
                                    disabled={$isLoading}
                                    onClick={() => questionMenuOpen.set(true)}
                                    className="bg-primary text-primary-foreground font-display font-bold uppercase"
                                >
                                    {t.questions.sidebar.addQuestion}
                                </SidebarMenuButton>
                            ) : (
                                <AddQuestionDialog>
                                    <SidebarMenuButton disabled={$isLoading}>
                                        {t.questions.sidebar.addQuestion}
                                    </SidebarMenuButton>
                                </AddQuestionDialog>
                            )}
                        </SidebarMenuItem>
                        <SidebarMenuItem>
                            <a
                                href="https://github.com/taibeled/JetLagHideAndSeek"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <SidebarMenuButton className="bg-secondary text-secondary-foreground transition-colors">
                                    {t.questions.sidebar.starOnGithub}
                                </SidebarMenuButton>
                            </a>
                        </SidebarMenuItem>
                        {!$autoSave && (
                            <SidebarMenuItem>
                                <SidebarMenuButton
                                    className="bg-primary text-primary-foreground p-2 rounded-md font-semibold font-display transition-shadow duration-500"
                                    onClick={save}
                                    disabled={$isLoading}
                                >
                                    {t.common.save}
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        )}
                    </SidebarMenu>
                </SidebarGroupContent>
            </SidebarGroup>
        </Sidebar>
    );
};
