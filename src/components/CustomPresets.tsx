import { useStore } from "@nanostores/react";
import * as React from "react";
import { toast } from "react-toastify";

import { Button } from "@/components/ui/button";
import { getMessages, useT } from "@/i18n";
import {
    type CustomPreset,
    customPresets,
    deleteCustomPreset,
    saveCustomPreset,
    updateCustomPreset,
} from "@/lib/context";
import { questionModified, questions } from "@/lib/context";
import { hasUnsafeKeys } from "@/lib/game-schema";
import { questionSchema } from "@/maps/schema";

type Props = {
    data: any;
    presetTypeHint: string;
};

const safeClone = (v: any) =>
    typeof structuredClone !== "undefined"
        ? structuredClone(v)
        : JSON.parse(JSON.stringify(v));

/**
 * Copy preset fields into a question's data, but only if the question is
 * still valid afterwards (presets can come from shared links or the
 * clipboard). Returns whether it was applied.
 */
const applyPresetData = (data: any, presetData: unknown): boolean => {
    if (
        typeof presetData !== "object" ||
        presetData === null ||
        hasUnsafeKeys(presetData)
    ) {
        return false;
    }
    const question = questions.get().find((q) => q.data === data);
    if (!question) return false;
    const candidate = questionSchema.safeParse({
        ...question,
        data: { ...data, ...safeClone(presetData) },
    });
    if (!candidate.success) return false;
    Object.assign(data, candidate.data.data);
    questionModified();
    return true;
};

const CustomPresets: React.FC<Props> = ({ data, presetTypeHint }) => {
    const $presets = useStore(customPresets);
    const t = useT();

    const presets = $presets.filter((p) =>
        presetTypeHint ? p.type === presetTypeHint : true,
    );

    const handleSave = async () => {
        const name = window.prompt(
            getMessages().options.presets.namePrompt,
            "",
        );
        if (!name) return;
        const toSave = {
            name,
            type: presetTypeHint || data.type || "custom",
            data: safeClone(data),
        };
        const p = saveCustomPreset(toSave);
        toast.success(getMessages().options.presets.saved(p.name));
    };

    const handleLoad = (preset: CustomPreset) => {
        // copy fields from preset.data into the question data so user can deviate
        if (!applyPresetData(data, preset.data)) {
            toast.error(getMessages().options.presets.invalidPreset);
            return;
        }
        toast.info(getMessages().options.presets.loaded(preset.name));
    };

    const handleEdit = (preset: CustomPreset) => {
        const newName = window.prompt(
            getMessages().options.presets.renamePrompt,
            preset.name,
        );
        if (!newName || newName === preset.name) return;
        updateCustomPreset(preset.id, { name: newName });
        toast.success(getMessages().options.presets.renamed(newName));
    };

    const handleDelete = (preset: CustomPreset) => {
        if (
            !window.confirm(
                getMessages().options.presets.deleteConfirm(preset.name),
            )
        )
            return;
        deleteCustomPreset(preset.id);
        toast.info(getMessages().options.presets.deleted(preset.name));
    };

    const handleShare = async (preset: CustomPreset) => {
        const payload = {
            name: preset.name,
            type: preset.type,
            data: preset.data,
        };
        try {
            await navigator.clipboard.writeText(JSON.stringify(payload));
            toast.success(getMessages().options.presets.copied);
        } catch {
            toast.error(getMessages().options.presets.copyFailed);
        }
    };

    const handleApplyFromClipboard = async () => {
        try {
            const text = await navigator.clipboard.readText();
            if (!text) {
                toast.error(getMessages().options.presets.clipboardEmpty);
                return;
            }
            const payload = JSON.parse(text);
            if (!payload.data) {
                toast.error(getMessages().options.presets.notAPreset);
                return;
            }
            if (!applyPresetData(data, payload.data)) {
                toast.error(getMessages().options.presets.invalidPreset);
                return;
            }
            toast.info(
                payload.name != null
                    ? getMessages().options.presets.applied(payload.name)
                    : getMessages().options.presets.appliedFromClipboard,
            );
        } catch {
            toast.error(getMessages().options.presets.parseFailed);
        }
    };

    return (
        <div className="p-2">
            <div className="flex flex-col sm:flex-row gap-2 *:w-[50%]">
                <Button onClick={handleSave}>
                    {t.options.presets.saveAsPreset}
                </Button>
                <Button variant="ghost" onClick={handleApplyFromClipboard}>
                    {t.options.presets.applyFromClipboard}
                </Button>
            </div>

            {presets.length === 0 ? (
                <div className="mt-2 text-sm text-muted-foreground">
                    {t.options.presets.noPresets}
                </div>
            ) : (
                <div className="mt-3 space-y-2 max-h-56 overflow-y-auto">
                    {presets.map((p) => (
                        <div
                            key={p.id}
                            className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 rounded border p-2"
                        >
                            <div className="flex-1 w-full">
                                <div className="font-semibold">{p.name}</div>
                                <div className="text-xs text-muted-foreground">
                                    {new Date(p.createdAt).toLocaleString()}
                                </div>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                                <Button size="sm" onClick={() => handleLoad(p)}>
                                    {t.options.presets.load}
                                </Button>
                                <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => handleEdit(p)}
                                >
                                    {t.options.presets.edit}
                                </Button>
                                <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => handleShare(p)}
                                >
                                    {t.options.presets.share}
                                </Button>
                                <Button
                                    size="sm"
                                    variant="destructive"
                                    onClick={() => handleDelete(p)}
                                >
                                    {t.common.delete}
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CustomPresets;
