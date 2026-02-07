<?php

declare(strict_types=1);

namespace App\Queries;

use App\Enums\SocialAuthProvider;
use App\Models\OAuthProvider;
use Illuminate\Database\Eloquent\Builder;

final class OAuthProviderQuery
{
    /** @var Builder<OAuthProvider> */
    private Builder $builder;

    public function __invoke(): self
    {
        $this->builder = OAuthProvider::query();

        return clone $this;
    }

    public function byProvider(SocialAuthProvider $socialAuthProvider): self
    {
        $this->builder->where('provider', $socialAuthProvider);

        return clone $this;
    }

    public function byProviderId(string $providerId): self
    {
        $this->builder->where('provider_id', $providerId);

        return clone $this;
    }

    public function first(): ?OAuthProvider
    {
        /** @var null|OAuthProvider */
        return $this->builder->first();
    }
}
