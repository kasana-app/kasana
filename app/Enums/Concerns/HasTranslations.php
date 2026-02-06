<?php

declare(strict_types=1);

namespace App\Enums\Concerns;

trait HasTranslations
{
    public function label(): string
    {
        $enumKey = str($this::class)
            ->classBasename()
            ->snake()
            ->lower()
            ->toString();

        $translationKey = "enums.{$enumKey}.{$this->value}";

        return __($translationKey) !== $translationKey
            ? __($translationKey)
            : $this->name;
    }
}
