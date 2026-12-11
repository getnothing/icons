import base from '@getnothing/oxfmt/oxfmtrc.json' with { type: 'json' };

export default { ...base, ignorePatterns: [...base.ignorePatterns, '.generated/**', 'staging/**'] };
